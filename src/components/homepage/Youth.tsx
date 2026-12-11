'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { useT } from './i18n';
import { CONFIG } from './data';

const LADDER = [
  { level: { en: 'Helper', ur: 'Helper' }, note: { en: 'Paid from the first site', ur: 'Pehli site se kamai' } },
  { level: { en: 'Technician', ur: 'Technician' }, note: { en: 'Skill-checked, rated by clients', ur: 'Skill check, clients ki rating' } },
  { level: { en: 'Senior technician', ur: 'Senior technician' }, note: { en: 'Bigger jobs, better rates', ur: 'Bade kaam, behtar rates' } },
  { level: { en: 'Team lead', ur: 'Team lead' }, note: { en: 'Runs crews on business sites', ur: 'Business sites par crew chalata hai' } },
];

const PILLARS = [
  { icon: 'i-wallet', title: { en: 'Work', ur: 'Kaam' }, body: { en: 'Real jobs near home from week one, with 90% of every job paid straight to the wallet.', ur: 'Pehle hafte se ghar ke qareeb asal kaam, har job ka 90% seedha wallet mein.' } },
  { icon: 'i-shield', title: { en: 'Training', ur: 'Training' }, body: { en: 'Learning alongside senior crews on live sites, with safety and customer-handling built in.', ur: 'Senior crews ke saath live sites par seekhna, safety aur customer se baat cheet samait.' } },
  { icon: 'i-trend', title: { en: 'A career path', ur: 'Career ka raasta' }, body: { en: 'Every rated job counts toward the next level, and levels open the door to leading teams.', ur: 'Har rated job agla level qareeb laati hai, aur levels team lead banne ka darwaza kholte hain.' } },
];

export default function Youth() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const headRef = useReveal<HTMLDivElement>(0);
  const ladderRef = useReveal<HTMLDivElement>(1);
  const t = useT();

  return (
    <section className="section" id="youth" aria-labelledby="youth-title">
      <div className="wrap" ref={scaleRef}>
        <div className="youth">
          <div className="youth__head" data-reveal ref={headRef}>
            <p className="eyebrow">{t({ en: 'Every job builds a career', ur: 'Har kaam aik career banata hai' })}</p>
            <h2 id="youth-title">{t({ en: 'Talent is everywhere here. ', ur: 'Hunar har jagah hai. ' })}<span className="hl">{t({ en: 'Now it has a ladder.', ur: 'Ab is ki seedhi bhi hai.' })}</span></h2>
            <p className="lead">{t({
              en: 'Pakistan has one of the youngest workforces in the world, and too much of its skill goes unpaid or unseen. Every booking on KarobarLink pays a young tradesperson fairly, teaches them on the job, and moves them one step up.',
              ur: 'Pakistan ki workforce duniya ki sab se jawan workforces mein se hai, magar bohat sa hunar be-qeemat ya nazar se ojhal rehta hai. KarobarLink par har booking aik jawan kaarigar ko munasib kamai, kaam par training aur aik qadam aage deti hai.',
            })}</p>
          </div>

          <div className="youth__pillars">
            {PILLARS.map((p) => (
              <div className="pillar" key={p.title.en}>
                <span className="pillar__icon"><Icon id={p.icon} /></span>
                <h3>{t(p.title)}</h3>
                <p>{t(p.body)}</p>
              </div>
            ))}
          </div>

          <div className="ladder" data-reveal ref={ladderRef}>
            <ol>
              {LADDER.map((l, i) => (
                <li key={l.level.en} style={{ '--i': i } as React.CSSProperties}>
                  <span className="ladder__step">{t({ en: 'Level', ur: 'Level' })} {i + 1}</span>
                  <b>{t(l.level)}</b>
                  <small>{t(l.note)}</small>
                </li>
              ))}
            </ol>
            <a className="btn btn--primary btn--icon" href={CONFIG.links.worker} target="_blank" rel="noopener">
              {t({ en: 'Start at level one', ur: 'Level 1 se shuru karein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
