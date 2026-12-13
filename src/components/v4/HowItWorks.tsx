'use client';

import { useT } from '@/components/homepage/i18n';

export default function HowItWorks({ variant = 'home' }: { variant?: 'home' | 'setup' }) {
  const t = useT();
  const steps = [
    {
      title: variant === 'setup' ? { en: 'Submit your scope', ur: 'Apna scope bhejein' } : { en: 'Submit scope or book in app', ur: 'Scope bhejein ya app mein book karein' },
      body: variant === 'setup'
        ? { en: 'Share project type, location and size in under 60 seconds. A project lead calls back to book the site visit.', ur: '60 second se kam mein project, jagah aur size batayein. Project lead call kar ke site visit tay karega.' }
        : { en: 'Request a commercial site visit or pick a home service in under 60 seconds.', ur: '60 second se kam mein commercial site visit mangwayein ya ghar ki service chunein.' },
    },
    {
      title: { en: 'Verified dispatch & fixed plan', ur: 'Verified team aur fixed plan' },
      body: { en: 'Get matched with vetted specialists and a clear execution schedule.', ur: 'Vetted specialists aur saaf schedule ke saath match hon.' },
    },
    {
      title: { en: 'Track & sign off in app', ur: 'App mein track aur sign off' },
      body: { en: 'Monitor progress digitally from start to handover, or bridge straight to WhatsApp when needed.', ur: 'Shuru se handover tak progress app mein dekhein, zaroorat ho to seedha WhatsApp par.' },
    },
  ];
  return (
    <section className="v4-section" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <div className="v4-head">
          <p className="v4-eyebrow">{t({ en: 'How it works', ur: 'Kaise kaam karta hai' })}</p>
          <h2 id="how-title">{t({ en: 'Three steps. Zero chasing.', ur: 'Teen qadam. Koi bhaag daud nahi.' })}</h2>
        </div>
        <ol className="v4-steps">
          {steps.map((s, i) => (
            <li key={i}>
              <span className="v4-steps__num">0{i + 1}</span>
              <h3>{t(s.title)}</h3>
              <p>{t(s.body)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
