'use client';

import { Icon } from '@/components/homepage/IconSprite';
import { useT } from '@/components/homepage/i18n';
import { CONFIG } from '@/components/homepage/data';

const MILESTONES = [
  { status: 'done', title: { en: 'Site audit', ur: 'Site audit' }, meta: { en: 'Survey, measurements, scope signed', ur: 'Survey, naap, scope sign' } },
  { status: 'done', title: { en: 'Civil & fit-out', ur: 'Civil aur fit-out' }, meta: { en: 'Partitions, ceiling, flooring', ur: 'Partitions, ceiling, farsh' } },
  { status: 'live', title: { en: 'MEP & networking', ur: 'MEP aur networking' }, meta: { en: 'Power, HVAC, cabling, CCTV', ur: 'Bijli, HVAC, cabling, CCTV' } },
  { status: 'next', title: { en: 'Ready-to-work handover', ur: 'Kaam ke liye tayyar handover' }, meta: { en: 'Tested, signed off in the app', ur: 'Test, app mein sign off' } },
] as const;

/** Hero, left/right 60/40. `variant="setup"` drops the home/worker routing for B2B ad traffic. */
export default function Hero({ variant = 'home' }: { variant?: 'home' | 'setup' }) {
  const t = useT();
  const proposalHref = variant === 'setup' ? '#proposal' : CONFIG.links.proposal;

  return (
    <section className="v4-hero" aria-labelledby="hero-title">
      <div className="wrap v4-hero__grid">
        <div className="v4-hero__copy">
          <p className="v4-eyebrow v4-eyebrow--light">
            {variant === 'setup'
              ? t({ en: 'Islamabad & Rawalpindi • Office setup & market entry', ur: 'Islamabad aur Rawalpindi • Office setup aur market entry' })
              : t({ en: 'Islamabad & Rawalpindi • Turnkey commercial & home operations', ur: 'Islamabad aur Rawalpindi • Commercial aur ghar ke kaam, aik jagah' })}
          </p>
          <h1 id="hero-title">
            {t({ en: 'Arrive to a working office, ', ur: 'Pohanchiye to office chal raha ho, ' })}
            <em>{t({ en: 'not a list of contractors.', ur: 'contractors ki list nahi.' })}</em>
          </h1>
          <p className="v4-hero__sub">
            {t({
              en: 'End-to-end office fit-outs, IT infrastructure and facility maintenance on a single fixed timeline. Built for growing teams and international companies launching in Pakistan.',
              ur: 'Office fit-out, IT infrastructure aur facility maintenance, shuru se aakhir tak, aik fixed timeline par. Barhti teams aur Pakistan mein qadam rakhne wali international companies ke liye.',
            })}
          </p>
          <div className="v4-hero__ctas">
            <a className="btn btn--primary btn--lg btn--icon" href={proposalHref}>
              {t({ en: 'Get a Proposal', ur: 'Proposal lein' })} <span className="btn__dot"><Icon id="i-arrow-down" /></span>
            </a>
            {variant === 'home' && (
              <a className="btn btn--outline-light btn--lg" href={CONFIG.links.webApp} target="_blank" rel="noopener">
                {t({ en: 'Open Web App', ur: 'Web App kholein' })}
              </a>
            )}
          </div>
          {variant === 'home' && (
            <p className="v4-hero__route">
              <span>{t({ en: 'Looking for home repairs or technical jobs?', ur: 'Ghar ki repair ya technical naukri chahiye?' })}</span>
              <a href="#homes">{t({ en: 'Book Home Service', ur: 'Ghar ki service book karein' })} <Icon id="i-arrow-down" /></a>
              <span aria-hidden="true">•</span>
              <a href="#workers">{t({ en: 'Join as a Technician', ur: 'Technician ban kar judiye' })} <Icon id="i-arrow-down" /></a>
            </p>
          )}
        </div>

        <aside className="v4-track" aria-label={t({ en: 'Sample project timeline', ur: 'Project timeline ka namoona' })}>
          <div className="v4-track__head">
            <div>
              <p className="v4-track__label">{t({ en: 'Project', ur: 'Project' })}</p>
              <p className="v4-track__title">{t({ en: 'Floor 4 office, Blue Area', ur: 'Floor 4 office, Blue Area' })}</p>
            </div>
            <span className="v4-live"><span className="live-dot live-dot--sm" /> {t({ en: 'On schedule', ur: 'Waqt par' })}</span>
          </div>
          <ol className="v4-track__steps">
            {MILESTONES.map((m) => (
              <li key={m.title.en} className={`is-${m.status}`}>
                <span className="v4-track__dot" aria-hidden="true">{m.status === 'done' ? <Icon id="i-check" /> : null}</span>
                <div>
                  <b>{t(m.title)}</b>
                  <small>{t(m.meta)}</small>
                </div>
                <span className="v4-track__state">
                  {m.status === 'done' ? t({ en: 'Done', ur: 'Mukammal' }) : m.status === 'live' ? t({ en: 'In progress', ur: 'Jaari' }) : t({ en: 'Next', ur: 'Agla' })}
                </span>
              </li>
            ))}
          </ol>
          <div className="v4-track__foot">
            <span><Icon id="i-users" /> {t({ en: '1 project lead · 9 specialists', ur: '1 project lead · 9 specialists' })}</span>
            <span><Icon id="i-pen" /> {t({ en: 'Digital sign-off', ur: 'Digital sign-off' })}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
