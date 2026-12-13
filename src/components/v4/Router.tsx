'use client';

import { Icon } from '@/components/homepage/IconSprite';
import { useT } from '@/components/homepage/i18n';
import { CONFIG } from '@/components/homepage/data';

export default function Router() {
  const t = useT();
  const doors = [
    {
      key: 'biz', icon: 'i-building', tone: 'navy',
      tag: { en: 'For businesses & foreign launches', ur: 'Businesses aur foreign launches' },
      body: { en: 'Full office setup, renovation and ongoing maintenance.', ur: 'Poora office setup, renovation aur mustaqil maintenance.' },
      cta: { en: 'Request Office Proposal', ur: 'Office proposal mangwayein' }, href: CONFIG.links.proposal, external: false,
    },
    {
      key: 'home', icon: 'i-pin', tone: 'white',
      tag: { en: 'For homes', ur: 'Gharon ke liye' },
      body: { en: 'Verified electricians, plumbers, AC techs and painters at your door.', ur: 'Verified electrician, plumber, AC technician aur painter, seedha aap ke ghar.' },
      cta: { en: 'Get the App', ur: 'App hasil karein' }, href: CONFIG.links.app, external: true,
      note: { en: 'Instant web access — no store download required', ur: 'Foran web par — store se download ki zaroorat nahi' },
    },
    {
      key: 'work', icon: 'i-trend', tone: 'yellow',
      tag: { en: 'For youth & technicians', ur: 'Naujawan aur technicians' },
      body: { en: 'Paid technical training, steady daily jobs and a real career path.', ur: 'Paid technical training, rozana ka pakka kaam aur asal career.' },
      cta: { en: 'Apply to Join', ur: 'Apply karein' }, href: '#workers', external: false,
    },
  ] as const;

  return (
    <section className="v4-router" aria-label={t({ en: 'Choose your path', ur: 'Apna raasta chunein' })}>
      <div className="wrap v4-router__grid">
        {doors.map((d) => (
          <a
            key={d.key}
            className={`v4-door v4-door--${d.tone}`}
            href={d.href}
            {...(d.external ? { target: '_blank', rel: 'noopener' } : {})}
          >
            <span className="v4-door__icon"><Icon id={d.icon} /></span>
            <span className="v4-door__tag">{t(d.tag)}</span>
            <span className="v4-door__body">{t(d.body)}</span>
            <span className="v4-door__cta">{t(d.cta)} <Icon id="i-arrow" /></span>
            {'note' in d && <span className="v4-door__note">{t(d.note)}</span>}
          </a>
        ))}
      </div>
    </section>
  );
}
