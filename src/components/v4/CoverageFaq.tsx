'use client';

import { Icon } from '@/components/homepage/IconSprite';
import { useT } from '@/components/homepage/i18n';
import type { Bi } from '@/components/homepage/i18n';

const ISB = ['Blue Area', 'F-6 to F-11', 'G-5 to G-11', 'I-8 to I-10', 'DHA', 'Bahria Enclave', 'Gulberg'];
const RWP = ['Bahria Town Phases 1–8', 'Saddar', 'Chaklala Scheme III', 'Satellite Town', 'Peshawar Road'];

const FAQS: { q: Bi; a: Bi; tag: 'biz' | 'all' }[] = [
  { tag: 'biz', q: { en: 'How long does an office setup take?', ur: 'Office setup mein kitna waqt lagta hai?' },
    a: { en: 'A 20 to 60 seat office usually runs six to eight weeks from site audit to handover. The exact timeline is fixed in the proposal before work starts, and progress is visible in the app every day.', ur: '20 se 60 seats ka office aam tor par site audit se handover tak 6 se 8 hafte leta hai. Asal timeline kaam se pehle proposal mein fix hoti hai, aur progress rozana app mein nazar aati hai.' } },
  { tag: 'biz', q: { en: 'Can a team abroad manage the setup remotely?', ur: 'Kya bahar baithi team setup remotely sambhal sakti hai?' },
    a: { en: 'Yes. Approvals, daily photo reports and sign-offs all happen in the app, and one project lead on the ground is the single point of contact in English or Urdu.', ur: 'Ji haan. Approvals, rozana photo reports aur sign-off sab app mein hote hain, aur zameen par aik project lead English ya Urdu mein aap ka wahid rabta hai.' } },
  { tag: 'biz', q: { en: 'Can I take only part of the scope?', ur: 'Kya sirf kuch kaam le sakte hain?' },
    a: { en: 'Yes. Pick fit-out, IT and power, or maintenance on its own. The team, the standard and the sign-off stay the same.', ur: 'Ji haan. Sirf fit-out, IT aur power, ya maintenance lein. Team, miyar aur sign-off wohi rehte hain.' } },
  { tag: 'all', q: { en: 'How does booking in the app work?', ur: 'App mein booking kaise hoti hai?' },
    a: { en: 'Open the web app, create an account, pick a service and a time. The verified worker’s profile appears before arrival, and you track the job until it is done. No store download needed.', ur: 'Web app kholein, account banayein, service aur waqt chunein. Aane se pehle verified worker ki profile nazar aati hai, aur kaam mukammal hone tak track karein. Store download ki zaroorat nahi.' } },
  { tag: 'all', q: { en: 'Can I reach the team on WhatsApp?', ur: 'Kya team se WhatsApp par baat ho sakti hai?' },
    a: { en: 'Yes. Send floor plans, photos or questions to the project desk on WhatsApp at any point, before or after you submit a request.', ur: 'Ji haan. Request se pehle ya baad, floor plan, photos ya sawal kisi bhi waqt WhatsApp par project desk ko bhejein.' } },
  { tag: 'all', q: { en: 'How do technicians join?', ur: 'Technicians kaise judte hain?' },
    a: { en: 'Register in the web app with your CNIC, a smartphone and a few photos or a short video of your work. After a skill check you start getting jobs near you and move up levels with every rated job.', ur: 'Web app mein CNIC, smartphone aur kaam ki kuch photos ya choti video ke saath register karein. Skill check ke baad qareeb ke jobs milne lagte hain aur har rated job ke saath level barhta hai.' } },
];

export default function CoverageFaq({ variant = 'home' }: { variant?: 'home' | 'setup' }) {
  const t = useT();
  const faqs = variant === 'setup' ? FAQS.filter((f) => f.tag === 'biz' || f.q.en.includes('WhatsApp')) : FAQS;
  return (
    <section className="v4-section" id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="v4-coverage" id="areas">
          <div className="v4-coverage__head">
            <span className="v4-icon"><Icon id="i-pin" /></span>
            <div>
              <h2>{t({ en: 'Twin cities coverage', ur: 'Jurwan sheheron mein service' })}</h2>
              <p>{t({ en: 'Active zones today', ur: 'Aaj ke active ilaqe' })}</p>
            </div>
          </div>
          <div className="v4-coverage__city">
            <b>Islamabad</b>
            <ul>{ISB.map((z) => <li key={z}>{z}</li>)}</ul>
          </div>
          <div className="v4-coverage__city">
            <b>Rawalpindi</b>
            <ul>{RWP.map((z) => <li key={z}>{z}</li>)}</ul>
          </div>
        </div>

        <div className="v4-faq">
          <div>
            <p className="v4-eyebrow">{t({ en: 'FAQ', ur: 'Sawal jawab' })}</p>
            <h2 id="faq-title">{t({ en: 'Straight answers.', ur: 'Seedhe jawab.' })}</h2>
          </div>
          <div className="v4-faq__list">
            {faqs.map((f, i) => (
              <details key={f.q.en} open={i === 0}>
                <summary>{t(f.q)}<span className="v4-faq__plus" aria-hidden="true"><Icon id="i-plus" /></span></summary>
                <p>{t(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
