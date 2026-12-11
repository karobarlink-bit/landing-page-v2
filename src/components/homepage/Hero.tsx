'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './IconSprite';
import { useBooking } from './BookingContext';
import ThemedSelect from './ThemedSelect';
import { useT } from './i18n';
import type { Bi } from './i18n';
import { CONFIG, CITIES, waLink } from './data';

const SERVICE_OPTIONS: { value: string; name: string; price: Bi }[] = [
  { value: 'electrician', name: 'Electrician', price: { en: 'from PKR 800', ur: 'PKR 800 se' } },
  { value: 'plumber', name: 'Plumber', price: { en: 'from PKR 700', ur: 'PKR 700 se' } },
  { value: 'ac', name: 'AC Technician', price: { en: 'from PKR 2,500', ur: 'PKR 2,500 se' } },
  { value: 'cctv', name: 'CCTV', price: { en: 'from PKR 3,500', ur: 'PKR 3,500 se' } },
  { value: 'carpenter', name: 'Carpenter', price: { en: 'from PKR 1,000', ur: 'PKR 1,000 se' } },
  { value: 'painter', name: 'Painter', price: { en: 'from PKR 4,500', ur: 'PKR 4,500 se' } },
];

const DESKTOP_GAP_Y_PX = 16;
const DESKTOP_GAP_X_PX = 44;
const DESKTOP_RADIUS_PX = 40;
const HERO_CLOSE_DISTANCE = 140;
// Below this width there's no gap and no scroll-driven animation at all —
// flush edges, no JS, no scroll listener, nothing to cost on a phone.
// (The per-section scale-in-on-scroll effect elsewhere is unrelated to
// this and still runs at every width.)
const MOBILE_BREAKPOINT = '(max-width: 720px)';

export default function Hero() {
  const { openBooking } = useBooking();
  const t = useT();
  const [service, setService] = useState('electrician');
  const [city, setCity] = useState('islamabad');
  const waHref = waLink("Assalam o Alaikum, I'd like to book a service.");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const mq = window.matchMedia(MOBILE_BREAKPOINT);

    const startDesktop = () => {
      let raf = 0;
      const apply = () => {
        const t = Math.min(1, window.scrollY / HERO_CLOSE_DISTANCE);
        el.style.setProperty('--hero-gap-y', `${DESKTOP_GAP_Y_PX * (1 - t)}px`);
        el.style.setProperty('--hero-gap-x', `${DESKTOP_GAP_X_PX * (1 - t)}px`);
        el.style.setProperty('--hero-radius', `${DESKTOP_RADIUS_PX * (1 - t)}px`);
        raf = 0;
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(apply);
      };
      apply();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        if (raf) cancelAnimationFrame(raf);
      };
    };

    let stop: (() => void) | null = null;
    const sync = () => {
      stop?.();
      stop = null;
      if (mq.matches) {
        el.style.setProperty('--hero-gap-y', '0px');
        el.style.setProperty('--hero-gap-x', '0px');
        el.style.setProperty('--hero-radius', '0px');
      } else {
        stop = startDesktop();
      }
    };

    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      stop?.();
    };
  }, []);

  const onQuickbookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openBooking({ service, city });
  };

  return (
    <section className="hero" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hero__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="hero__img"
          src="/images/hero-electrical-1200.webp"
          srcSet="/images/hero-electrical-1200.webp 1200w, /images/hero-electrical-2400.webp 2400w"
          sizes="100vw"
          alt="A technician's gloved hands working on a home electrical distribution board"
          width={2400}
          height={1800}
          fetchPriority="high"
        />
        <div className="hero__shade" aria-hidden="true" />

        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="pill pill--glass">
              <span className="live-dot" aria-hidden="true" />{' '}
              {t({
                en: 'Live in Islamabad & Rawalpindi · Rolling out across Pakistan',
                ur: 'Islamabad aur Rawalpindi mein live · Pure Pakistan mein jald',
              })}
            </p>
            <h1 id="hero-title">
              {t({ en: 'Skilled, ', ur: 'Mahir, ' })}
              <em>{t({ en: 'verified', ur: 'verified' })}</em>
              {t({
                en: ' home professionals — at a price you see first.',
                ur: ' ghar ke kaarigar — pehle rate dekhein, phir book karein.',
              })}
            </h1>
            <p className="hero__sub">
              {t({
                en: 'Electricians, plumbers, AC technicians, CCTV installers, carpenters and painters. Every worker is CNIC-checked and rated, every rate is fixed before booking, and you pay only after the job is done.',
                ur: 'Electrician, plumber, AC technician, CCTV installer, carpenter aur painter. Har worker CNIC-checked aur rated hai, har rate booking se pehle fix hota hai, aur payment sirf kaam mukammal hone ke baad.',
              })}
            </p>

            <form className="quickbook" aria-label="Quick booking" onSubmit={onQuickbookSubmit}>
              <div className="quickbook__field">
                <span>{t({ en: 'Service', ur: 'Service' })}</span>
                <ThemedSelect
                  ariaLabel="Choose a service"
                  value={service}
                  onChange={setService}
                  options={SERVICE_OPTIONS.map((o) => ({
                    value: o.value,
                    label: <>{o.name} · <span className="themed-select__price">{t(o.price)}</span></>,
                  }))}
                />
              </div>
              <div className="quickbook__field">
                <span>{t({ en: 'City', ur: 'Shehar' })}</span>
                <ThemedSelect
                  ariaLabel="Choose your city"
                  value={city}
                  onChange={setCity}
                  options={Object.entries(CITIES).filter(([, c]) => c.live).map(([key, c]) => ({ value: key, label: c.name }))}
                />
              </div>
              <button className="btn btn--primary btn--icon quickbook__go" type="submit">
                {t({ en: 'Book now', ur: 'Abhi book karein' })} <span className="btn__dot"><Icon id="i-arrow" /></span>
              </button>
            </form>

            <div className="hero__alt">
              <a className="link-light" href={CONFIG.links.worker} target="_blank" rel="noopener">
                {t({ en: 'Are you a technician? Join free', ur: 'Aap kaarigar hain? Muft judiye' })} <Icon id="i-arrow" />
              </a>
              {waHref && (
                <a className="link-light wa-only" href={waHref} target="_blank" rel="noopener">
                  <Icon id="i-whatsapp" /> {t({ en: 'Book on WhatsApp', ur: 'WhatsApp par book karein' })}
                </a>
              )}
            </div>
          </div>

          <aside className="hero__cards" aria-label="Highlights">
            <div className="statcard">
              <div className="statcard__num">4.8<small>/5</small></div>
              <div className="stars" aria-label="4.8 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => <Icon key={i} id="i-star" />)}
              </div>
              <div className="statcard__bar" aria-hidden="true"><i /></div>
              <p>{t({ en: 'Average rating from 640+ verified job reviews', ur: '640+ verified job reviews ka average rating' })}</p>
            </div>
            <div className="jobcard">
              <div className="jobcard__top">
                <span className="tag tag--green"><span className="live-dot live-dot--sm" /> {t({ en: 'Confirmed', ur: 'Confirmed' })}</span>
                <span className="jobcard__id">#KL-24817</span>
              </div>
              <p className="jobcard__title">{t({ en: 'Ceiling fan installation', ur: 'Ceiling fan installation' })}</p>
              <p className="jobcard__meta"><Icon id="i-pin" /> G-13/2, Islamabad</p>
              <div className="jobcard__pro">
                <span className="avatar avatar--blue">HI</span>
                <div><b>Hamza I.</b><small>{t({ en: 'Electrician · Level 3 · ★ 4.9', ur: 'Electrician · Level 3 · ★ 4.9' })}</small></div>
                <span className="verified"><Icon id="i-shield" /> CNIC</span>
              </div>
              <div className="jobcard__price"><span>{t({ en: 'Fixed rate', ur: 'Fixed rate' })}</span><b>PKR 800</b></div>
            </div>
          </aside>
        </div>

        <div className="wrap">
          <ul className="truststrip" aria-label="Why customers trust KarobarLink">
            <li><Icon id="i-id" /><span><b>{t({ en: 'CNIC-verified', ur: 'CNIC-verified' })}</b> {t({ en: 'skill-tested workers', ur: 'skill-tested workers' })}</span></li>
            <li><Icon id="i-tag" /><span><b>{t({ en: 'Upfront PKR rates', ur: 'Pehle se PKR rate' })}</b> {t({ en: 'no haggling', ur: 'koi mol-tol nahi' })}</span></li>
            <li><Icon id="i-wallet" /><span><b>{t({ en: 'Pay after', ur: 'Payment baad mein' })}</b> {t({ en: 'the job is done', ur: 'kaam mukammal hone par' })}</span></li>
            <li><Icon id="i-warranty" /><span><b>{t({ en: '30-day', ur: '30 din ki' })}</b> {t({ en: 'workmanship warranty', ur: 'kaam ki warranty' })}</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
