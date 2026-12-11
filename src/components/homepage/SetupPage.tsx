'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { useT } from './i18n';
import type { Bi } from './i18n';
import Proposal from './Proposal';

const SCOPE: { icon: string; title: Bi; items: string[] }[] = [
  { icon: 'i-pin', title: { en: 'Space', ur: 'Jagah' }, items: ['Shortlist by headcount, budget and commute', 'Site visits with photo and video walkthroughs', 'Condition survey before the lease is signed'] },
  { icon: 'i-roller', title: { en: 'Fit-out & renovation', ur: 'Fit-out aur renovation' }, items: ['Partitions, false ceilings and flooring', 'Paint, joinery and workstation fitting', 'Washrooms, pantry and meeting rooms'] },
  { icon: 'i-bolt', title: { en: 'Installation', ur: 'Installation' }, items: ['Power distribution, UPS, generator and solar', 'Networking, CCTV and access control', 'Split and ducted AC, lighting and fixtures'] },
  { icon: 'i-warranty', title: { en: 'Upkeep', ur: 'Dekh bhaal' }, items: ['Planned maintenance on a monthly schedule', 'On-call repairs with a response target', 'Every visit signed off and on one invoice'] },
];

const TIMELINE: { when: Bi; title: Bi; body: Bi }[] = [
  { when: { en: 'Week 1', ur: 'Hafta 1' }, title: { en: 'Brief and survey', ur: 'Brief aur survey' }, body: { en: 'A call on headcount, budget and move-in date, followed by a shortlist or a survey of the space already chosen.', ur: 'Headcount, budget aur move-in date par call, phir shortlist ya chuni hui jagah ka survey.' } },
  { when: { en: 'Week 2', ur: 'Hafta 2' }, title: { en: 'Fixed proposal', ur: 'Fixed proposal' }, body: { en: 'Layout, scope, crew and timeline in one document, priced in full before anything starts.', ur: 'Layout, scope, crew aur timeline aik document mein, kaam se pehle poori qeemat.' } },
  { when: { en: 'Weeks 3–8', ur: 'Hafta 3–8' }, title: { en: 'Build and install', ur: 'Tameer aur installation' }, body: { en: 'Crews work under one project lead, with daily photo updates for teams following from another time zone.', ur: 'Crews aik project lead ke neeche, doosre time zone se dekhne walon ke liye rozana photo updates.' } },
  { when: { en: 'Handover', ur: 'Handover' }, title: { en: 'Signed, tested, live', ur: 'Signed, tested, live' }, body: { en: 'Every system tested, every room signed off in the app, keys handed over, upkeep plan switched on.', ur: 'Har system test, har kamra app mein sign off, chabiyan handover, maintenance plan shuru.' } },
];

const COMPARE: { alone: Bi; partner: Bi }[] = [
  { alone: { en: 'Six contractors, six quotes, six phone numbers', ur: 'Chhe contractors, chhe quotes, chhe numbers' }, partner: { en: 'One project lead and one contract', ur: 'Aik project lead, aik contract' } },
  { alone: { en: 'Prices that move once work begins', ur: 'Kaam shuru hote hi qeemat badalti hai' }, partner: { en: 'Fixed scope, priced before work starts', ur: 'Kaam se pehle fixed scope aur qeemat' } },
  { alone: { en: 'Unknown workers on site', ur: 'Site par anjaan log' }, partner: { en: 'CNIC-verified, rated, levelled crews', ur: 'CNIC-verified, rated crews' } },
  { alone: { en: 'Paper receipts and guesswork', ur: 'Kaghazi raseedein aur andaze' }, partner: { en: 'Digital sign-off with time and photos', ur: 'Waqt aur photos ke saath digital sign-off' } },
  { alone: { en: 'Starting over when something breaks', ur: 'Kuch toote to phir se shuru' }, partner: { en: 'The same team keeps it running', ur: 'Wohi team chalati rehti hai' } },
];

function Head({ eyebrow, title, hl, lead }: { eyebrow: Bi; title: Bi; hl: Bi; lead?: Bi }) {
  const ref = useReveal<HTMLDivElement>(0);
  const t = useT();
  return (
    <div className="center-head" data-reveal ref={ref}>
      <p className="eyebrow">{t(eyebrow)}</p>
      <h2>{t(title)}<span className="hl">{t(hl)}</span></h2>
      {lead && <p className="lead">{t(lead)}</p>}
    </div>
  );
}

export default function SetupPage() {
  const t = useT();
  const scopeRef = useSectionScale<HTMLDivElement>();
  const timeRef = useSectionScale<HTMLDivElement>();
  const cmpRef = useSectionScale<HTMLDivElement>();

  return (
    <div className="kl-home">
      <main id="main">
        <section className="sp-hero" aria-labelledby="sp-title">
          <div className="wrap">
            <p className="pill pill--glass"><span className="live-dot" aria-hidden="true" /> {t({ en: 'Office setup · Islamabad & Rawalpindi', ur: 'Office setup · Islamabad aur Rawalpindi' })}</p>
            <h1 id="sp-title">{t({ en: 'Land on Monday. ', ur: 'Peer ko pohanchein. ' })}<em>{t({ en: 'Open for business on Tuesday.', ur: 'Mangal ko kaam shuru.' })}</em></h1>
            <p className="sp-hero__sub">{t({
              en: 'For teams expanding into Pakistan, KarobarLink handles the physical side of arriving: the space, the build, every installation and the upkeep after. One project lead on the ground, one contract, one invoice.',
              ur: 'Pakistan aane wali teams ke liye KarobarLink aane ka sara physical kaam sambhalta hai: jagah, tameer, har installation aur baad ki dekh bhaal. Zameen par aik project lead, aik contract, aik invoice.',
            })}</p>
            <div className="btn-row">
              <a className="btn btn--primary btn--lg btn--icon" href="#setup-proposal">{t({ en: 'Get a proposal', ur: 'Proposal hasil karein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span></a>
              <a className="btn btn--ghost-light btn--lg" href="#scope">{t({ en: 'See what is covered', ur: 'Kya shamil hai' })}</a>
            </div>
            <ul className="sp-hero__facts">
              <li><b>1</b><span>{t({ en: 'project lead, start to finish', ur: 'project lead, shuru se aakhir tak' })}</span></li>
              <li><b>1</b><span>{t({ en: 'contract for every trade', ur: 'contract, har kaam ke liye' })}</span></li>
              <li><b>1</b><span>{t({ en: 'invoice, every month', ur: 'invoice, har maheene' })}</span></li>
            </ul>
          </div>
        </section>

        <section className="section" id="scope" aria-label="What is covered">
          <div className="wrap" ref={scopeRef}>
            <Head
              eyebrow={{ en: 'What one partner covers', ur: 'Aik partner kya sambhalta hai' }}
              title={{ en: 'From empty floor ', ur: 'Khaali floor se ' }}
              hl={{ en: 'to first meeting.', ur: 'pehli meeting tak.' }}
              lead={{ en: 'Take the whole package or just the stage that is missing. The crew, the standard and the sign-off stay the same.', ur: 'Poora package lein ya sirf woh hissa jo chahiye. Crew, miyar aur sign-off wohi rehte hain.' }}
            />
            <div className="sp-scope">
              {SCOPE.map((s, i) => (
                <article key={s.title.en} className="sp-scope__card">
                  <span className="teamstep__num">0{i + 1}</span>
                  <span className="teamstep__icon"><Icon id={s.icon} /></span>
                  <h3>{t(s.title)}</h3>
                  <ul>{s.items.map((it) => <li key={it}><Icon id="i-check" />{it}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--tint" aria-label="Timeline">
          <div className="wrap" ref={timeRef}>
            <Head
              eyebrow={{ en: 'How it runs', ur: 'Kaam kaise chalta hai' }}
              title={{ en: 'A clear plan, ', ur: 'Saaf plan, ' }}
              hl={{ en: 'visible from anywhere.', ur: 'kahin se bhi nazar mein.' }}
            />
            <ol className="sp-time">
              {TIMELINE.map((s) => (
                <li key={s.title.en}>
                  <span className="sp-time__when">{t(s.when)}</span>
                  <h3>{t(s.title)}</h3>
                  <p>{t(s.body)}</p>
                </li>
              ))}
            </ol>
            <p className="footnote">{t({ en: 'Typical for a 20 to 60 seat office. Larger or multi-site projects get their own plan.', ur: '20 se 60 seats ke office ke liye aam timeline. Bade projects ka alag plan.' })}</p>
          </div>
        </section>

        <section className="section" aria-label="Comparison">
          <div className="wrap" ref={cmpRef}>
            <Head
              eyebrow={{ en: 'Why one partner', ur: 'Aik partner kyun' }}
              title={{ en: 'Less to manage. ', ur: 'Kam jhanjhat. ' }}
              hl={{ en: 'More to show for it.', ur: 'Zyada nateeja.' }}
            />
            <div className="sp-cmp" role="table" aria-label="Doing it alone compared with KarobarLink">
              <div className="sp-cmp__row sp-cmp__row--head" role="row">
                <span role="columnheader">{t({ en: 'Doing it alone', ur: 'Khud karna' })}</span>
                <span role="columnheader">{t({ en: 'With KarobarLink', ur: 'KarobarLink ke saath' })}</span>
              </div>
              {COMPARE.map((c) => (
                <div className="sp-cmp__row" role="row" key={c.alone.en}>
                  <span role="cell"><Icon id="i-x" />{t(c.alone)}</span>
                  <span role="cell"><Icon id="i-check" />{t(c.partner)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Proposal id="setup-proposal" />
      </main>
    </div>
  );
}
