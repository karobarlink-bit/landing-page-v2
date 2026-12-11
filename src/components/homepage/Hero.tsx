'use client';

import { useEffect, useRef } from 'react';
import { Icon } from './IconSprite';
import { useT } from './i18n';
import { CONFIG } from './data';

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
  const t = useT();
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

  return (
    <section className="hero hero--biz" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hero__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="hero__img"
          src="/images/city-islamabad-1200.webp"
          alt="Islamabad skyline with the Margalla Hills behind it"
          width={1200}
          height={800}
          fetchPriority="high"
        />
        <div className="hero__shade" aria-hidden="true" />

        <div className="wrap hsplit">
          <div className="hsplit__biz">
            <p className="pill pill--glass">
              <span className="live-dot" aria-hidden="true" />{' '}
              {t({ en: 'For businesses · Islamabad & Rawalpindi', ur: 'Businesses ke liye · Islamabad aur Rawalpindi' })}
            </p>
            <h1 id="hero-title">
              {t({ en: 'Built, fitted and kept running. ', ur: 'Banaya, fit kiya, chalta rakha. ' })}
              <em>{t({ en: 'By one accountable team.', ur: 'Aik zimmedar team ke saath.' })}</em>
            </h1>
            <p className="hero__sub">
              {t({
                en: 'Managed crews of verified electricians, plumbers, AC, CCTV, carpentry and paint specialists for offices, schools, clinics and shops. A team lead on site, a fixed scope, a digital sign-off and one monthly invoice.',
                ur: 'Offices, schools, clinics aur shops ke liye verified electricians, plumbers, AC, CCTV, carpentry aur paint ki managed crews. Site par team lead, fixed scope, digital sign-off aur maheene ka aik invoice.',
              })}
            </p>
            <div className="btn-row hero__actions">
              <a className="btn btn--primary btn--lg btn--icon" href={CONFIG.links.proposal}>
                {t({ en: 'Get a proposal', ur: 'Proposal hasil karein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
              </a>
              <a className="btn btn--ghost-light btn--lg" href={CONFIG.links.setup}>
                {t({ en: 'Opening an office? Start here', ur: 'Naya office? Yahan se shuru karein' })}
              </a>
            </div>
          </div>

          <div className="hsplit__home">
            <span className="hsplit__tag"><Icon id="i-pin" /> {t({ en: 'For homes', ur: 'Gharon ke liye' })}</span>
            <h2>{t({ en: 'One verified expert at your door.', ur: 'Aik verified kaarigar aap ke darwaze par.' })}</h2>
            <p>{t({ en: 'Electrician, plumber, AC, CCTV, carpenter or painter. See the rate first, pay after the job, covered for 30 days.', ur: 'Electrician, plumber, AC, CCTV, carpenter ya painter. Pehle rate dekhein, kaam ke baad payment, 30 din ki warranty.' })}</p>
            <ul className="hsplit__ticks">
              <li><Icon id="i-id" />{t({ en: 'CNIC-checked, rated workers', ur: 'CNIC-checked, rated workers' })}</li>
              <li><Icon id="i-tag" />{t({ en: 'Fixed PKR rates, no haggling', ur: 'Fixed PKR rates, koi mol-tol nahi' })}</li>
            </ul>
            <a className="btn btn--blue btn--icon" href={CONFIG.links.app}>
              {t({ en: 'Get the app', ur: 'App hasil karein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
            </a>
          </div>

          <a className="hsplit__earn" href={CONFIG.links.worker} target="_blank" rel="noopener">
            <span className="hsplit__earn-icon"><Icon id="i-trend" /></span>
            <span><b>{t({ en: 'Earn with Karobar Link', ur: 'Karobar Link ke saath kamaayein' })}</b> {t({ en: 'Paid work, training and a career path for skilled young workers.', ur: 'Hunarmand naujawanon ke liye kaam, training aur career.' })}</span>
            <Icon id="i-arrow" />
          </a>
        </div>

        <div className="wrap">
          <ul className="truststrip" aria-label="How KarobarLink runs a site">
            <li><Icon id="i-users" /><span><b>{t({ en: 'Managed crews', ur: 'Managed crews' })}</b> {t({ en: 'with a lead on site', ur: 'site par team lead' })}</span></li>
            <li><Icon id="i-tag" /><span><b>{t({ en: 'Fixed scope', ur: 'Fixed scope' })}</b> {t({ en: 'priced before work starts', ur: 'kaam se pehle qeemat' })}</span></li>
            <li><Icon id="i-pen" /><span><b>{t({ en: 'Digital sign-off', ur: 'Digital sign-off' })}</b> {t({ en: 'signature, time, photos', ur: 'signature, waqt, photos' })}</span></li>
            <li><Icon id="i-invoice" /><span><b>{t({ en: 'One invoice', ur: 'Aik invoice' })}</b> {t({ en: 'every branch, every month', ur: 'har branch, har maheena' })}</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
