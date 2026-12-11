'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { useT } from './i18n';
import type { Bi } from './i18n';
import { CONFIG } from './data';

interface Door {
  key: string;
  icon: string;
  tag: Bi;
  title: Bi;
  body: Bi;
  points: Bi[];
  cta: Bi;
  href: string;
  external?: boolean;
  tone: 'navy' | 'light' | 'yellow';
}

const DOORS: Door[] = [
  {
    key: 'business', icon: 'i-building', tone: 'navy',
    tag: { en: 'For businesses', ur: 'Businesses ke liye' },
    title: { en: 'A crew for every site, one invoice for all of them.', ur: 'Har site ke liye crew, sab ke liye aik invoice.' },
    body: { en: 'Offices, schools, clinics, shops and warehouses. Fit-outs, installations and scheduled upkeep, run by a team lead.', ur: 'Offices, schools, clinics, shops aur warehouses. Fit-out, installation aur maintenance, team lead ki nigrani mein.' },
    points: [
      { en: 'Recommended team, matched to the job', ur: 'Kaam ke mutabiq recommended team' },
      { en: 'Signed off digitally by your site in-charge', ur: 'Site in-charge ka digital sign-off' },
    ],
    cta: { en: 'Get a proposal', ur: 'Proposal hasil karein' }, href: CONFIG.links.proposal,
  },
  {
    key: 'homes', icon: 'i-pin', tone: 'light',
    tag: { en: 'For homes', ur: 'Gharon ke liye' },
    title: { en: 'One verified expert at your door.', ur: 'Aik verified kaarigar aap ke darwaze par.' },
    body: { en: 'Electrical, plumbing, AC, CCTV, carpentry and paint. The rate is on screen before you book, and payment comes after the job.', ur: 'Electrical, plumbing, AC, CCTV, carpentry aur paint. Rate booking se pehle screen par, payment kaam ke baad.' },
    points: [
      { en: 'CNIC-checked, rated professionals', ur: 'CNIC-checked, rated kaarigar' },
      { en: '30-day workmanship warranty', ur: '30 din ki kaam ki warranty' },
    ],
    cta: { en: 'Get the app', ur: 'App hasil karein' }, href: CONFIG.links.app,
  },
  {
    key: 'workers', icon: 'i-trend', tone: 'yellow',
    tag: { en: 'For skilled workers', ur: 'Hunarmand workers ke liye' },
    title: { en: 'Paid work now. A career after.', ur: 'Abhi kamai. Aage career.' },
    body: { en: 'Jobs near you from week one, training on real sites, and levels that lead from helper to team lead.', ur: 'Pehle hafte se qareeb ke jobs, asal sites par training, aur helper se team lead tak levels.' },
    points: [
      { en: '90% of every job goes to you', ur: 'Har job ka 90% aap ka' },
      { en: 'Free to join', ur: 'Judna muft hai' },
    ],
    cta: { en: 'Join as a worker', ur: 'Worker ban kar judiye' }, href: CONFIG.links.worker, external: true,
  },
];

function DoorCard({ door, index }: { door: Door; index: number }) {
  const ref = useReveal<HTMLElement>(index);
  const t = useT();
  return (
    <article className={`door door--${door.tone}`} data-reveal ref={ref} aria-labelledby={`door-${door.key}`}>
      <div className="door__head">
        <span className="door__icon"><Icon id={door.icon} /></span>
        <span className="door__tag">{t(door.tag)}</span>
      </div>
      <h3 id={`door-${door.key}`}>{t(door.title)}</h3>
      <p>{t(door.body)}</p>
      <ul>
        {door.points.map((p) => <li key={p.en}><Icon id="i-check" />{t(p)}</li>)}
      </ul>
      <a
        className={`btn btn--icon ${door.tone === 'navy' ? 'btn--primary' : door.tone === 'yellow' ? 'btn--navy' : 'btn--blue'}`}
        href={door.href}
        {...(door.external ? { target: '_blank', rel: 'noopener' } : {})}
      >
        {t(door.cta)} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
      </a>
    </article>
  );
}

export default function Doors() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const headRef = useReveal<HTMLDivElement>(0);
  const t = useT();
  return (
    <section className="section section--compact" id="start" aria-labelledby="doors-title">
      <div className="wrap" ref={scaleRef}>
        <div className="split-head split-head--tight" data-reveal ref={headRef}>
          <div>
            <p className="eyebrow">{t({ en: 'Start here', ur: 'Yahan se shuru' })}</p>
            <h2 id="doors-title">{t({ en: 'Three ways in. ', ur: 'Teen raaste. ' })}<span className="hl">{t({ en: 'One standard of work.', ur: 'Kaam ka aik hi miyar.' })}</span></h2>
          </div>
          <p className="lead">{t({ en: 'The same verified workforce serves a corporate floor, a family home and the people who do the work. Pick the door that fits.', ur: 'Wohi verified workforce corporate floor, ghar aur kaam karne walon, sab ke liye. Apna darwaza chunein.' })}</p>
        </div>
        <div className="doors">
          {DOORS.map((d, i) => <DoorCard key={d.key} door={d} index={i} />)}
        </div>
      </div>
    </section>
  );
}
