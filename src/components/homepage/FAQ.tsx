'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';

const TABS = [
  { id: 'business', label: 'Business' },
  { id: 'home', label: 'Homeowners' },
  { id: 'workers', label: 'Workers' },
] as const;

type TabId = (typeof TABS)[number]['id'];

const HOME_FAQS = [
  { q: 'How are rates set?', a: 'Every service has a starting rate shown in the app before you book. If the job turns out bigger, the worker adds the extra item and its price in the app — it only goes ahead once you accept.' },
  { q: 'When and how do I pay?', a: 'Only after the job is complete. Pay by cash, JazzCash, Easypaisa or bank transfer.' },
  { q: 'What does the 30-day warranty cover?', a: 'If the same problem returns within 30 days, a worker comes back and fixes it free of charge. You claim it in the app.' },
  { q: 'How are workers checked? Is it safe?', a: 'Every worker goes through a CNIC check, a skill check and submits a police character certificate. Their level and ratings are visible before they arrive, and every visit is logged with a QR check-in. Your phone number stays private.' },
  { q: "What if the worker is late or doesn't come?", a: "The time is agreed when you book. If the worker doesn't arrive, tell support in the app and KarobarLink will send another verified worker." },
  { q: 'Who pays for parts?', a: "Parts are charged separately from the labour rate, and you're told the cost before any work starts." },
  { q: 'Which cities do you serve?', a: "Islamabad and Rawalpindi are live now. Lahore and Karachi launch next, followed by Faisalabad, Peshawar, Multan and Sialkot. You can register from any city and get a message the day KarobarLink goes live there." },
] as const;

const WORKER_FAQS = [
  { q: 'Is there a fee to join?', a: 'No. Joining KarobarLink is free.' },
  { q: 'How do I get jobs?', a: 'You choose the areas you work in. When a job is posted there, you get an alert in the app and apply.' },
  { q: 'How much will I earn?', a: '90% of every job is yours. Your take-home amount is shown on the job card before you apply.' },
  { q: 'When and how am I paid?', a: 'Once the customer pays, your share goes to your wallet. From there you can withdraw to JazzCash, Easypaisa or your bank.' },
  { q: 'What documents do I need?', a: 'Your CNIC, a smartphone, and two photos or a short video of your work. A police certificate raises your level.' },
  { q: "What if the customer isn't there?", a: 'Report it in the app and support will contact the customer.' },
] as const;

const BUSINESS_FAQS = [
  { q: 'How do you pick the team?', a: 'Based on the job, site and timing, KarobarLink recommends a team in the app. You review the listings and confirm.' },
  { q: 'What work is covered?', a: 'Electrical, plumbing, AC, CCTV, carpentry, painting and routine maintenance visits.' },
  { q: 'What does the digital signature prove?', a: 'That your site in-charge checked the work and accepted it. The signature, time and photos are stored together.' },
  { q: 'How do invoices work?', a: 'Every visit is recorded, and you receive one invoice at the end of the month.' },
  { q: 'Can KarobarLink set up a new office end to end?', a: 'Yes. One project lead covers the space shortlist, fit-out, installations and upkeep, on one contract and one invoice. The full breakdown is on the setup page.' },
  { q: 'Is there a single point of contact?', a: 'Every business account has a named project lead who speaks English and Urdu, sends daily progress updates and is accountable for the crew on site.' },
  { q: 'What about more than one branch?', a: 'Each branch has its own site in-charge who signs off, and everything rolls into one invoice.' },
] as const;

function FaqPanel({ id, labelledBy, hidden, items }: { id: string; labelledBy: string; hidden: boolean; items: readonly { q: string; a: string }[] }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const details = Array.from(panel.querySelectorAll('details'));
    const onToggle = (d: HTMLDetailsElement) => () => {
      if (d.open) details.forEach((o) => { if (o !== d) o.open = false; });
    };
    const handlers = details.map((d) => {
      const h = onToggle(d);
      d.addEventListener('toggle', h);
      return { d, h };
    });
    return () => handlers.forEach(({ d, h }) => d.removeEventListener('toggle', h));
  }, []);

  return (
    <div className="faq__panel" role="tabpanel" id={id} aria-labelledby={labelledBy} hidden={hidden} ref={panelRef}>
      {items.map((item, i) => (
        <details key={item.q} open={i === 0}>
          <summary>{item.q}<span className="faq__plus"><Icon id="i-plus" /></span></summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export default function FAQ() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const [active, setActive] = useState<TabId>('business');
  const [focusTarget, setFocusTarget] = useState<TabId | null>(null);
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({ home: null, workers: null, business: null });
  const introRef = useReveal<HTMLDivElement>(0);

  useEffect(() => {
    if (focusTarget) {
      tabRefs.current[focusTarget]?.focus();
      setFocusTarget(null);
    }
  }, [focusTarget]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('[data-faq-tab]');
      if (el) setActive(el.getAttribute('data-faq-tab') as TabId);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const onTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = TABS[(index + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
    setActive(next.id);
    setFocusTarget(next.id);
  };

  return (
    <section className="section section--compact" id="faq" aria-labelledby="faq-title">
      <div className="wrap" ref={scaleRef}>
        <div className="faq">
          <div className="faq__intro" data-reveal ref={introRef}>
            <p className="eyebrow eyebrow--light">FAQ</p>
            <h2 id="faq-title">Questions, answered.</h2>
            <p className="lead lead--light">Pricing, safety, warranty and coverage. Can&apos;t find yours? Ask KarobarLink support any time.</p>
            <div className="faq__tabs" role="tablist" aria-label="FAQ categories">
              {TABS.map((t, i) => (
                <button
                  key={t.id}
                  ref={(el) => { tabRefs.current[t.id] = el; }}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-controls={`panel-${t.id}`}
                  aria-selected={active === t.id}
                  tabIndex={active === t.id ? 0 : -1}
                  onClick={() => setActive(t.id)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="faq__panels">
            <FaqPanel id="panel-home" labelledBy="tab-home" hidden={active !== 'home'} items={HOME_FAQS} />
            <FaqPanel id="panel-workers" labelledBy="tab-workers" hidden={active !== 'workers'} items={WORKER_FAQS} />
            <FaqPanel id="panel-business" labelledBy="tab-business" hidden={active !== 'business'} items={BUSINESS_FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
