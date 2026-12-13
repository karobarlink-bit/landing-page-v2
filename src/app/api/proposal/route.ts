// Receives the "Request Proposal" form. Validates, logs, then forwards to
// whichever destinations are configured. With no env vars set it still
// succeeds (the lead is in the server log), so the funnel never breaks.
//
// Optional env vars:
//   PROPOSAL_WEBHOOK_URL  JSON POST of the lead (Zapier, Make, a CRM, Slack…)
//   RESEND_API_KEY + PROPOSAL_EMAIL_TO (+ PROPOSAL_EMAIL_FROM)  email via Resend

import { NextResponse } from 'next/server';
import { validateProposal, type ProposalInput } from '@/lib/proposal';

export const runtime = 'nodejs';

function reference(): string {
  const t = Date.now().toString(36).toUpperCase().slice(-5);
  const r = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `KL-${t}${r}`;
}

async function forwardWebhook(url: string, lead: ProposalInput & { ref: string; receivedAt: string }) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`webhook ${res.status}`);
}

async function sendResend(key: string, to: string, from: string, lead: ProposalInput & { ref: string }) {
  const lines = [
    `Reference: ${lead.ref}`,
    `Project type: ${lead.projectType}`,
    `Location: ${lead.location}`,
    `Area / team size: ${lead.areaSize}`,
    `Name: ${lead.name}`,
    `Company: ${lead.company || '—'}`,
    `WhatsApp: ${lead.whatsapp}`,
  ];
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from,
      to: to.split(',').map((s) => s.trim()).filter(Boolean),
      subject: `Proposal request ${lead.ref}: ${lead.projectType} · ${lead.company || lead.name}`,
      text: lines.join('\n'),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`resend ${res.status}`);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { form: 'Invalid request.' } }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (body && typeof body === 'object' && (body as Record<string, unknown>).website) {
    return NextResponse.json({ ok: true, ref: reference() });
  }

  const result = validateProposal(body);
  if (!result.ok) return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });

  const lead = { ...result.data, ref: reference(), receivedAt: new Date().toISOString() };
  console.info('[proposal]', JSON.stringify(lead));

  const tasks: Promise<void>[] = [];
  const webhook = process.env.PROPOSAL_WEBHOOK_URL;
  if (webhook) tasks.push(forwardWebhook(webhook, lead));
  const resendKey = process.env.RESEND_API_KEY;
  const emailTo = process.env.PROPOSAL_EMAIL_TO;
  if (resendKey && emailTo) {
    tasks.push(sendResend(resendKey, emailTo, process.env.PROPOSAL_EMAIL_FROM || 'Karobar Link <onboarding@resend.dev>', lead));
  }
  const outcomes = await Promise.allSettled(tasks);
  outcomes.forEach((o) => {
    if (o.status === 'rejected') console.error('[proposal] forward failed', lead.ref, String(o.reason));
  });

  return NextResponse.json({ ok: true, ref: lead.ref });
}
