'use client';

import { Icon } from '@/components/homepage/IconSprite';
import { useT } from '@/components/homepage/i18n';
import type { Bi } from '@/components/homepage/i18n';

// Sample reviews for the preview. Replace with real client quotes before ads run.
const REVIEWS: { kind: 'biz' | 'home'; quote: Bi; name: string; role: Bi; initials: string }[] = [
  {
    kind: 'biz', initials: 'SR', name: 'Saad R.',
    role: { en: 'Operations Manager · Software house, Blue Area', ur: 'Operations Manager · Software house, Blue Area' },
    quote: { en: 'Forty seats, cabling, AC and a server room, handled by one project lead. The weekly photo report meant head office never had to chase anyone.', ur: 'Chaalees seats, cabling, AC aur server room, sab aik project lead ne sambhala. Har hafte ki photo report se head office ko kisi ke peeche nahi bhaagna pada.' },
  },
  {
    kind: 'biz', initials: 'AK', name: 'Ayesha K.',
    role: { en: 'Country Lead · International NGO, F-7', ur: 'Country Lead · International NGO, F-7' },
    quote: { en: 'Approvals happened from abroad, in the app. The team arrived to desks, Wi-Fi and backup power on the date that was promised.', ur: 'Approvals bahar se app mein hoti rahin. Team aayi to desks, Wi-Fi aur backup power wade ki tareekh par tayyar thay.' },
  },
  {
    kind: 'biz', initials: 'UB', name: 'Usman B.',
    role: { en: 'Admin Head · Clinic chain, Rawalpindi', ur: 'Admin Head · Clinic chain, Rawalpindi' },
    quote: { en: 'Three branches on one maintenance plan. Every visit is signed off by the branch in-charge, so nothing slips through.', ur: 'Teen branches aik maintenance plan par. Har visit branch in-charge sign karta hai, kuch reh nahi jaata.' },
  },
  {
    kind: 'home', initials: 'FN', name: 'Fatima N.',
    role: { en: 'Homeowner · Bahria Town Phase 7', ur: 'Ghar ki maalik · Bahria Town Phase 7' },
    quote: { en: 'The electrician showed up on time, his profile was in the app, and the job was done in one visit.', ur: 'Electrician waqt par aaya, us ki profile app mein thi, aur kaam aik hi visit mein ho gaya.' },
  },
];

const STATS: { big: Bi; label: Bi }[] = [
  { big: { en: '1 lead', ur: '1 lead' }, label: { en: 'Single-point accountability from audit to handover', ur: 'Audit se handover tak aik zimmedar' } },
  { big: { en: '100%', ur: '100%' }, label: { en: 'Background-vetted technicians, CNIC and skill checked', ur: 'Har technician ki CNIC aur skill check' } },
  { big: { en: '2 cities', ur: '2 shehar' }, label: { en: 'Twin cities coverage across Islamabad and Rawalpindi', ur: 'Islamabad aur Rawalpindi dono mein' } },
];

export default function Proof({ variant = 'home' }: { variant?: 'home' | 'setup' }) {
  const t = useT();
  const reviews = variant === 'setup' ? REVIEWS.filter((r) => r.kind === 'biz') : REVIEWS;
  return (
    <section className="v4-section v4-section--navy" id="proof" aria-labelledby="proof-title">
      <div className="wrap">
        <div className="v4-head">
          <p className="v4-eyebrow v4-eyebrow--light">{t({ en: 'Operational standards', ur: 'Kaam ka miyar' })}</p>
          <h2 id="proof-title">{t({ en: 'Held to a standard you can check.', ur: 'Aisa miyar jo aap khud check kar sakein.' })}</h2>
        </div>
        <dl className="v4-stats">
          {STATS.map((s) => (
            <div key={s.label.en}>
              <dt>{t(s.big)}</dt>
              <dd>{t(s.label)}</dd>
            </div>
          ))}
        </dl>
        <div className={`v4-reviews${reviews.length === 3 ? ' v4-reviews--3' : ''}`}>
          {reviews.map((r) => (
            <figure key={r.name} className="v4-review">
              <div className="stars stars--yellow" aria-label={t({ en: '5 out of 5', ur: '5 mein se 5' })}>
                {Array.from({ length: 5 }).map((_, i) => <Icon key={i} id="i-star" />)}
              </div>
              <blockquote>“{t(r.quote)}”</blockquote>
              <figcaption>
                <span className="avatar avatar--yellow">{r.initials}</span>
                <span><b>{r.name}</b><small>{t(r.role)}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
