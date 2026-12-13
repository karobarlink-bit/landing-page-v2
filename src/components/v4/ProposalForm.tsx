'use client';

import { useState } from 'react';
import { Icon } from '@/components/homepage/IconSprite';
import { useT } from '@/components/homepage/i18n';
import type { Bi } from '@/components/homepage/i18n';
import { CONFIG, waLink } from '@/components/homepage/data';
import { AREA_SIZES, PROJECT_TYPES, validateProposal, type ProposalErrors, type ProjectType, type AreaSize } from '@/lib/proposal';

const TYPE_LABELS: Record<ProjectType, Bi> = {
  'New Office Setup': { en: 'New Office Setup', ur: 'Naya office setup' },
  Renovation: { en: 'Renovation', ur: 'Renovation' },
  'Ongoing Maintenance': { en: 'Ongoing Maintenance', ur: 'Mustaqil maintenance' },
  'Foreign Company Launch': { en: 'Foreign Company Launch', ur: 'Foreign company launch' },
};

const ERR_UR: Partial<Record<keyof ProposalErrors, string>> = {
  projectType: 'Project ki qisam chunein.',
  areaSize: 'Andazan size chunein.',
  location: 'Shehar aur sector likhein.',
  name: 'Poora naam likhein.',
  whatsapp: 'Pakistani mobile number likhein, maslan 300 1234567.',
};

const SIZE_LABELS: Record<AreaSize, Bi> = {
  'Under 2,000 sq ft': { en: 'Under 2,000 sq ft', ur: '2,000 sq ft se kam' },
  '2,000–5,000 sq ft': { en: '2,000–5,000 sq ft', ur: '2,000–5,000 sq ft' },
  '5,000+ sq ft': { en: '5,000+ sq ft', ur: '5,000 sq ft se zyada' },
};

type Done = { ref: string; projectType: ProjectType; location: string; areaSize: AreaSize; company: string; name: string };

export default function ProposalForm() {
  const t = useT();
  const [projectType, setProjectType] = useState<ProjectType>('New Office Setup');
  const [areaSize, setAreaSize] = useState<AreaSize>(AREA_SIZES[0]);
  const [errors, setErrors] = useState<ProposalErrors & { form?: string }>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<Done | null>(null);

  const errText = (k: keyof ProposalErrors) => (errors[k] ? t({ en: errors[k]!, ur: ERR_UR[k] ?? errors[k]! }) : null);

  const deskMessage = (d?: Partial<Done>) =>
    [
      'Assalam o Alaikum, Karobar Link project desk.',
      d?.ref ? `Proposal request ${d.ref}.` : 'I want to discuss an office project.',
      d?.projectType ? `Project: ${d.projectType}` : '',
      d?.location ? `Location: ${d.location}` : '',
      d?.areaSize ? `Size: ${d.areaSize}` : '',
      d?.company ? `Company: ${d.company}` : '',
      'Sharing the floor plan and details here.',
    ].filter(Boolean).join('\n');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const payload = {
      projectType,
      areaSize,
      location: String(f.get('location') ?? ''),
      name: String(f.get('name') ?? ''),
      company: String(f.get('company') ?? ''),
      whatsapp: String(f.get('whatsapp') ?? ''),
      website: String(f.get('website') ?? ''),
    };
    const local = validateProposal(payload);
    if (!local.ok) { setErrors(local.errors); return; }
    setErrors({});
    setSending(true);
    try {
      const res = await fetch('/api/proposal', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
      const json = await res.json();
      if (!res.ok || !json.ok) { setErrors(json.errors ?? { form: 'error' }); return; }
      setDone({ ref: json.ref, projectType, areaSize, location: local.data.location, company: local.data.company, name: local.data.name });
    } catch {
      setErrors({ form: 'network' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="v4-section v4-section--slate" id="proposal" aria-labelledby="proposal-title">
      <div className="wrap v4-proposal">
        <div className="v4-proposal__copy">
          <p className="v4-eyebrow">{t({ en: 'Proposal', ur: 'Proposal' })}</p>
          <h2 id="proposal-title">{t({ en: 'Get an office setup or maintenance proposal.', ur: 'Office setup ya maintenance ka proposal lein.' })}</h2>
          <p className="v4-lead">{t({
            en: 'Share the basics below. Receive a structured plan and a callback, or jump straight to WhatsApp with your floor plan.',
            ur: 'Neeche bunyadi maloomat dein. Structured plan aur call back paayein, ya floor plan ke saath seedha WhatsApp par aa jayein.',
          })}</p>
          <ul className="v4-checks">
            <li><Icon id="i-check" />{t({ en: 'One project lead from audit to handover', ur: 'Audit se handover tak aik project lead' })}</li>
            <li><Icon id="i-check" />{t({ en: 'Fixed scope and timeline before work starts', ur: 'Kaam se pehle fixed scope aur timeline' })}</li>
            <li><Icon id="i-check" />{t({ en: 'Progress and sign-off tracked in the app', ur: 'Progress aur sign-off app mein' })}</li>
          </ul>
        </div>

        {done ? (
          <div className="v4-form v4-confirm" role="status" aria-live="polite">
            <span className="v4-confirm__badge"><Icon id="i-check" /></span>
            <h3>{t({ en: `Request received, ${done.name.split(' ')[0]}.`, ur: `Request mil gayi, ${done.name.split(' ')[0]}.` })}</h3>
            <p>{t({ en: 'A project lead will call you on WhatsApp to plan the site visit. Your reference is', ur: 'Project lead site visit tay karne ke liye WhatsApp par call karega. Aap ka reference hai' })} <b>{done.ref}</b>.</p>
            <dl className="v4-confirm__summary">
              <div><dt>{t({ en: 'Project', ur: 'Project' })}</dt><dd>{t(TYPE_LABELS[done.projectType])}</dd></div>
              <div><dt>{t({ en: 'Location', ur: 'Jagah' })}</dt><dd>{done.location}</dd></div>
              <div><dt>{t({ en: 'Size', ur: 'Size' })}</dt><dd>{t(SIZE_LABELS[done.areaSize])}</dd></div>
            </dl>
            <a className="btn btn--wa btn--lg v4-confirm__wa" href={waLink(deskMessage(done))} target="_blank" rel="noopener">
              <Icon id="i-whatsapp" /> {t({ en: 'Send floor plan on WhatsApp', ur: 'WhatsApp par floor plan bhejein' })}
            </a>
            <a className="btn btn--blue btn--lg btn--icon" href={CONFIG.links.webApp} target="_blank" rel="noopener">
              {t({ en: 'Open Web App & Track Request', ur: 'Web App kholein aur request track karein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
            </a>
            <p className="v4-sublabel"><Icon id="i-phone" /> {t({ en: 'Instant web access — no store download required', ur: 'Foran web par — store se download ki zaroorat nahi' })}</p>
          </div>
        ) : (
          <form className="v4-form" onSubmit={onSubmit} noValidate>
            <fieldset className="v4-pills">
              <legend>{t({ en: 'Project type', ur: 'Project ki qisam' })}</legend>
              {PROJECT_TYPES.map((p) => (
                <label key={p} className={projectType === p ? 'is-on' : ''}>
                  <input type="radio" name="projectType" value={p} checked={projectType === p} onChange={() => setProjectType(p)} />
                  {t(TYPE_LABELS[p])}
                </label>
              ))}
            </fieldset>

            <label className="v4-field">
              <span>{t({ en: 'City & sector', ur: 'Shehar aur sector' })}</span>
              <input name="location" required placeholder={t({ en: 'e.g. Blue Area, Islamabad', ur: 'maslan Blue Area, Islamabad' })} aria-invalid={!!errors.location} />
              {errText('location') && <em>{errText('location')}</em>}
            </label>

            <fieldset className="v4-pills v4-pills--sm">
              <legend>{t({ en: 'Approximate area / team size', ur: 'Andazan rakba / team size' })}</legend>
              {AREA_SIZES.map((a) => (
                <label key={a} className={areaSize === a ? 'is-on' : ''}>
                  <input type="radio" name="areaSize" value={a} checked={areaSize === a} onChange={() => setAreaSize(a)} />
                  {t(SIZE_LABELS[a])}
                </label>
              ))}
            </fieldset>

            <div className="v4-form__row">
              <label className="v4-field">
                <span>{t({ en: 'Full name', ur: 'Poora naam' })}</span>
                <input name="name" required autoComplete="name" aria-invalid={!!errors.name} />
                {errText('name') && <em>{errText('name')}</em>}
              </label>
              <label className="v4-field">
                <span>{t({ en: 'Company name', ur: 'Company ka naam' })}</span>
                <input name="company" autoComplete="organization" />
              </label>
            </div>

            <label className="v4-field">
              <span>{t({ en: 'WhatsApp number', ur: 'WhatsApp number' })}</span>
              <span className="v4-phone"><b>+92</b><input name="whatsapp" type="tel" inputMode="tel" required autoComplete="tel-national" placeholder="300 1234567" aria-invalid={!!errors.whatsapp} /></span>
              {errText('whatsapp') && <em>{errText('whatsapp')}</em>}
            </label>

            <input className="v4-hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            {errors.form && (
              <p className="v4-form__error">{t({ en: 'Could not send right now. Try again, or message the project desk on WhatsApp.', ur: 'Abhi request nahi gayi. Dobara koshish karein, ya WhatsApp par project desk ko message karein.' })}</p>
            )}

            <button className="btn btn--primary btn--lg btn--icon" type="submit" disabled={sending}>
              {sending ? t({ en: 'Sending…', ur: 'Bheja ja raha hai…' }) : t({ en: 'Request Proposal', ur: 'Proposal mangwayein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
            </button>

            <p className="v4-form__alt">
              {t({ en: 'Prefer to send a floor plan right now?', ur: 'Floor plan abhi bhejna hai?' })}{' '}
              <a href={waLink(deskMessage({ projectType }))} target="_blank" rel="noopener"><Icon id="i-whatsapp" /> {t({ en: 'Message Project Desk on WhatsApp', ur: 'WhatsApp par project desk ko message karein' })}</a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
