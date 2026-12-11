'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { useT } from './i18n';
import { CONFIG } from './data';

const STEPS = [
  { icon: 'i-building', title: { en: 'Share the brief', ur: 'Brief dein' }, body: { en: 'Site, scope and timing. A walkthrough is booked if the job needs one.', ur: 'Site, scope aur waqt. Zaroorat ho to site visit.' } },
  { icon: 'i-users', title: { en: 'Approve the team', ur: 'Team approve karein' }, body: { en: 'A recommended crew with profiles, levels and a fixed scope, ready to review in the app.', ur: 'Recommended crew, profiles, levels aur fixed scope ke saath, app mein.' } },
  { icon: 'i-clock', title: { en: 'Work runs on schedule', ur: 'Kaam waqt par' }, body: { en: 'A team lead checks the crew in, reports progress daily and solves problems on the spot.', ur: 'Team lead crew ko check-in karta hai, rozana report deta hai aur masle mauqe par hal karta hai.' } },
  { icon: 'i-pen', title: { en: 'Sign, then pay', ur: 'Sign, phir payment' }, body: { en: 'Your site in-charge signs in the app. Signature, time and photos are stored together, then billed once a month.', ur: 'Site in-charge app mein sign karta hai. Signature, waqt aur photos aik saath, phir maheene ka aik bill.' } },
];

const SECTORS = ['Corporate offices', 'Schools & campuses', 'Clinics & labs', 'Retail & restaurants', 'Banks & branches', 'Warehouses'];

function Step({ step, index }: { step: (typeof STEPS)[number]; index: number }) {
  const ref = useReveal<HTMLLIElement>(index);
  const t = useT();
  return (
    <li className="teamstep" data-reveal ref={ref}>
      <span className="teamstep__num">0{index + 1}</span>
      <span className="teamstep__icon"><Icon id={step.icon} /></span>
      <h3>{t(step.title)}</h3>
      <p>{t(step.body)}</p>
    </li>
  );
}

export default function Business() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const headRef = useReveal<HTMLDivElement>(0);
  const t = useT();

  return (
    <section className="section section--tint" id="business" aria-labelledby="business-title">
      <div className="wrap" ref={scaleRef}>
        <div className="split-head" data-reveal ref={headRef}>
          <div>
            <p className="eyebrow">{t({ en: 'For businesses', ur: 'Businesses ke liye' })}</p>
            <h2 id="business-title">{t({ en: 'Stop managing tradesmen. ', ur: 'Kaarigar sambhalna band karein. ' })}<span className="hl">{t({ en: 'Approve the work instead.', ur: 'Sirf kaam approve karein.' })}</span></h2>
          </div>
          <p className="lead">{t({ en: 'One call replaces six contractors. KarobarLink recommends the crew, a team lead runs the site, and nothing is billed until your own person signs it off.', ur: 'Aik call, chhe contractors ki jagah. KarobarLink crew recommend karta hai, team lead site chalata hai, aur aap ke apne bande ke sign ke baghair koi bill nahi.' })}</p>
        </div>

        <ol className="teamsteps">
          {STEPS.map((s, i) => <Step key={s.title.en} step={s} index={i} />)}
        </ol>

        <div className="sectors">
          <p>{t({ en: 'Built for', ur: 'In ke liye' })}</p>
          <ul>{SECTORS.map((s) => <li key={s}>{s}</li>)}</ul>
          <a className="btn btn--blue btn--icon" href={CONFIG.links.proposal}>
            {t({ en: 'Get a proposal', ur: 'Proposal hasil karein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
