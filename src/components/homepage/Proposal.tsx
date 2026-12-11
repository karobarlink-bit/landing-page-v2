'use client';

import { useState } from 'react';
import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { useT } from './i18n';
import { CONFIG } from './data';

const NEEDS = [
  { value: 'Full office setup', label: { en: 'Full office setup', ur: 'Mukammal office setup' } },
  { value: 'Fit-out or renovation', label: { en: 'Fit-out or renovation', ur: 'Fit-out ya renovation' } },
  { value: 'Installation (power, AC, CCTV, network)', label: { en: 'Installation: power, AC, CCTV, network', ur: 'Installation: bijli, AC, CCTV, network' } },
  { value: 'Scheduled maintenance', label: { en: 'Scheduled maintenance', ur: 'Scheduled maintenance' } },
];

/** "Get a proposal" form. Composes an email in the visitor's mail app; nothing is stored. */
export default function Proposal({ id = 'proposal' }: { id?: string }) {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const ref = useReveal<HTMLDivElement>(0);
  const t = useT();
  const [need, setNeed] = useState(NEEDS[0].value);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    const subject = `Proposal request: ${need} · ${get('company') || get('name')}`;
    const body = [
      `Name: ${get('name')}`,
      `Company: ${get('company')}`,
      `Phone / email: ${get('contact')}`,
      `City: ${get('city')}`,
      `Needed: ${need}`,
      '',
      get('details'),
    ].join('\n');
    window.location.href = `mailto:${CONFIG.proposalEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section section--compact" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap" ref={scaleRef}>
        <div className="proposal" data-reveal ref={ref}>
          <div className="proposal__copy">
            <p className="eyebrow eyebrow--light">{t({ en: 'Get a proposal', ur: 'Proposal hasil karein' })}</p>
            <h2 id={`${id}-title`}>{t({ en: 'Tell KarobarLink what the site needs.', ur: 'KarobarLink ko batayein site ko kya chahiye.' })}</h2>
            <p>{t({ en: 'A project lead replies with a recommended team, a fixed scope and a timeline. No obligation, no sales chase.', ur: 'Project lead recommended team, fixed scope aur timeline ke saath jawab deta hai. Koi pabandi nahi.' })}</p>
            <ul>
              <li><Icon id="i-check" />{t({ en: 'One project lead from brief to handover', ur: 'Brief se handover tak aik project lead' })}</li>
              <li><Icon id="i-check" />{t({ en: 'Fixed scope before any work starts', ur: 'Kaam se pehle fixed scope' })}</li>
              <li><Icon id="i-check" />{t({ en: 'One monthly invoice across sites', ur: 'Tamam sites ka aik maheenay ka invoice' })}</li>
            </ul>
          </div>

          <form className="pform" onSubmit={onSubmit}>
            <fieldset className="pform__needs">
              <legend>{t({ en: 'What is needed?', ur: 'Kya chahiye?' })}</legend>
              {NEEDS.map((n) => (
                <label key={n.value} className={need === n.value ? 'is-on' : ''}>
                  <input type="radio" name="need" value={n.value} checked={need === n.value} onChange={() => setNeed(n.value)} />
                  {t(n.label)}
                </label>
              ))}
            </fieldset>
            <div className="pform__grid">
              <label><span>{t({ en: 'Your name', ur: 'Naam' })}</span><input name="name" required autoComplete="name" /></label>
              <label><span>{t({ en: 'Company', ur: 'Company' })}</span><input name="company" autoComplete="organization" /></label>
              <label><span>{t({ en: 'Phone or email', ur: 'Phone ya email' })}</span><input name="contact" required /></label>
              <label><span>{t({ en: 'City', ur: 'Shehar' })}</span><input name="city" defaultValue="Islamabad" /></label>
            </div>
            <label className="pform__full"><span>{t({ en: 'Site and scope', ur: 'Site aur scope' })}</span><textarea name="details" rows={3} placeholder={t({ en: 'e.g. 4,000 sq ft floor in Blue Area, 40 seats, move-in by March', ur: 'maslan Blue Area mein 4,000 sq ft floor, 40 seats, March tak' })} /></label>
            <button className="btn btn--primary btn--lg btn--icon" type="submit">
              {t({ en: 'Send the brief', ur: 'Brief bhejein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
            </button>
            <p className="pform__note">{t({ en: `Opens your email app, addressed to ${CONFIG.proposalEmail}.`, ur: `Aap ki email app khulegi, ${CONFIG.proposalEmail} ke naam.` })}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
