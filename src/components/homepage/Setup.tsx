'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { useT } from './i18n';
import { CONFIG } from './data';

export const SETUP_STAGES = [
  { icon: 'i-pin', title: { en: 'Space', ur: 'Jagah' }, body: { en: 'Shortlisted to your headcount, budget and commute, and inspected before you sign.', ur: 'Headcount, budget aur safar ke mutabiq shortlist, sign se pehle inspection.' } },
  { icon: 'i-roller', title: { en: 'Fit-out', ur: 'Fit-out' }, body: { en: 'Partitions, ceilings, flooring, paint and joinery, built to the layout you approve.', ur: 'Partitions, ceiling, farsh, paint aur carpentry, aap ke approve kiye layout par.' } },
  { icon: 'i-bolt', title: { en: 'Installation', ur: 'Installation' }, body: { en: 'Power and backup, networking, CCTV and access, AC and lighting, tested and handed over.', ur: 'Bijli aur backup, networking, CCTV, AC aur lighting, test kar ke handover.' } },
  { icon: 'i-warranty', title: { en: 'Upkeep', ur: 'Dekh bhaal' }, body: { en: 'Scheduled maintenance and on-call repairs on one contract, from day one onward.', ur: 'Scheduled maintenance aur on-call repairs, aik contract par, pehle din se.' } },
];

export default function Setup() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const ref = useReveal<HTMLDivElement>(0);
  const t = useT();

  return (
    <section className="section section--flush" id="setup" aria-labelledby="setup-title">
      <div className="wrap" ref={scaleRef}>
        <div className="setup" data-reveal ref={ref}>
          <div className="setup__copy">
            <p className="eyebrow eyebrow--light">{t({ en: 'Opening an office here', ur: 'Yahan office khol rahe hain?' })}</p>
            <h2 id="setup-title">{t({ en: 'Arrive to a working office, ', ur: 'Pohanch kar kaam shuru, ' })}<span className="hl-yellow">{t({ en: 'not a list of contractors.', ur: 'contractors ki list nahi.' })}</span></h2>
            <p className="lead lead--light">{t({
              en: 'For teams expanding into Islamabad and Rawalpindi from abroad, KarobarLink is the partner on the ground: one project lead, one contract and one invoice covering the space, the build, every installation and the upkeep that follows.',
              ur: 'Bahar se Islamabad aur Rawalpindi aane wali teams ke liye, KarobarLink zameen par partner hai: aik project lead, aik contract aur aik invoice, jagah, tameer, har installation aur baad ki dekh bhaal ke liye.',
            })}</p>
            <div className="btn-row">
              <a className="btn btn--primary btn--icon" href={CONFIG.links.setup}>
                {t({ en: 'See how setup works', ur: 'Setup kaise hota hai' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
              </a>
              <a className="btn btn--ghost-light" href={CONFIG.links.proposal}>{t({ en: 'Get a proposal', ur: 'Proposal hasil karein' })}</a>
            </div>
          </div>
          <ol className="setup__stages">
            {SETUP_STAGES.map((s, i) => (
              <li key={s.title.en}>
                <span className="setup__num">0{i + 1}</span>
                <span className="setup__icon"><Icon id={s.icon} /></span>
                <div><b>{t(s.title)}</b><span>{t(s.body)}</span></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
