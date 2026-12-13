'use client';

import { Icon } from '@/components/homepage/IconSprite';
import { useT } from '@/components/homepage/i18n';

const PILLARS = [
  {
    icon: 'i-layout', size: 'wide',
    title: { en: 'Turnkey office fit-out', ur: 'Turnkey office fit-out' },
    body: { en: 'Partitioning, flooring, lighting and custom workstations built to spec.', ur: 'Partitions, farsh, lighting aur aap ke design ke mutabiq workstations.' },
    tags: [{ en: 'Partitions', ur: 'Partitions' }, { en: 'Gypsum ceilings', ur: 'Gypsum ceiling' }, { en: 'Flooring', ur: 'Farsh' }, { en: 'Workstations', ur: 'Workstations' }],
  },
  {
    icon: 'i-network', size: 'tall',
    title: { en: 'IT, power & networking', ur: 'IT, bijli aur networking' },
    body: { en: 'Structured cabling, server rooms, UPS and solar integration, and access control.', ur: 'Structured cabling, server room, UPS aur solar, aur access control.' },
    tags: [{ en: 'Cat6 cabling', ur: 'Cat6 cabling' }, { en: 'Server rooms', ur: 'Server room' }, { en: 'UPS & solar', ur: 'UPS aur solar' }, { en: 'Access control', ur: 'Access control' }],
  },
  {
    icon: 'i-globe', size: 'tall',
    title: { en: 'Foreign market entry setup', ur: 'Foreign market entry setup' },
    body: { en: 'Ready-to-occupy workspaces for international teams establishing operations in Islamabad and Rawalpindi.', ur: 'Islamabad aur Rawalpindi mein kaam shuru karne wali international teams ke liye foran istemal ke qabil workspace.' },
    tags: [{ en: 'Remote approvals', ur: 'Door se approvals' }, { en: 'Daily photo reports', ur: 'Rozana photo report' }, { en: 'One contract', ur: 'Aik contract' }],
  },
  {
    icon: 'i-wrench', size: 'wide',
    title: { en: 'Preventive facility maintenance', ur: 'Preventive facility maintenance' },
    body: { en: 'Scheduled electrical, plumbing and HVAC upkeep so operations never stall.', ur: 'Bijli, plumbing aur HVAC ki scheduled dekh bhaal, taake kaam kabhi na ruke.' },
    tags: [{ en: 'Monthly schedule', ur: 'Maheenay ka schedule' }, { en: 'On-call repairs', ur: 'Call par repair' }, { en: 'Signed visit log', ur: 'Signed visit record' }],
  },
] as const;

export default function B2BCore({ ctaHref = '#proposal' }: { ctaHref?: string }) {
  const t = useT();
  return (
    <section className="v4-section" id="business" aria-labelledby="core-title">
      <div className="wrap">
        <div className="v4-head">
          <p className="v4-eyebrow">{t({ en: 'For businesses & foreign launches', ur: 'Businesses aur foreign launches' })}</p>
          <h2 id="core-title">{t({ en: 'One accountable partner from bare shell to day-one operations.', ur: 'Khaali structure se pehle din ke kaam tak, aik zimmedar partner.' })}</h2>
          <p className="v4-lead">{t({
            en: 'Managing separate vendors for civil work, networking, HVAC and furnishing burns weeks of leadership time. Karobar Link executes the entire scope under one roof.',
            ur: 'Civil, networking, HVAC aur furnishing ke alag alag vendors sambhalne mein leadership ke hafte zaya hote hain. Karobar Link poora scope aik chhat ke neeche mukammal karta hai.',
          })}</p>
        </div>

        <div className="v4-bento">
          {PILLARS.map((p, i) => (
            <article key={p.title.en} className={`v4-bento__card v4-bento__card--${p.size}${i === 2 ? ' v4-bento__card--navy' : ''}`}>
              <div className="v4-bento__top">
                <span className="v4-icon"><Icon id={p.icon} /></span>
                <span className="v4-bento__num">0{i + 1}</span>
              </div>
              <h3>{t(p.title)}</h3>
              <p>{t(p.body)}</p>
              <ul>{p.tags.map((tag) => <li key={tag.en}>{t(tag)}</li>)}</ul>
            </article>
          ))}
        </div>

        <div className="v4-strip">
          <p>{t({ en: 'Planning an office move or expansion?', ur: 'Office shift ya expansion ka plan hai?' })}</p>
          <a className="btn btn--primary btn--icon" href={ctaHref}>
            {t({ en: 'Get a Custom Proposal', ur: 'Apna proposal lein' })} <span className="btn__dot"><Icon id="i-arrow-down" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
