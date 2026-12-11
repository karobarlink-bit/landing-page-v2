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
    <section className="hero hero--split" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hero__frame hsplit2">
        <div className="hpanel hpanel--biz">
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
          <div className="hpanel__inner">
            <span className="hpanel__tag hpanel__tag--dark"><Icon id="i-building" /> {t({ en: 'For businesses', ur: 'Businesses ke liye' })}</span>
            <h1 id="hero-title">
              {t({ en: 'Built, fitted and kept running. ', ur: 'Banaya, fit kiya, chalta rakha. ' })}
              <em>{t({ en: 'By one accountable team.', ur: 'Aik zimmedar team ke saath.' })}</em>
            </h1>
            <p className="hpanel__sub">
              {t({
                en: 'Managed crews of verified tradespeople for offices, schools, clinics and shops. A team lead on site, a fixed scope, a digital sign-off and one monthly invoice.',
                ur: 'Offices, schools, clinics aur shops ke liye verified kaarigaron ki managed crews. Site par team lead, fixed scope, digital sign-off aur maheene ka aik invoice.',
              })}
            </p>
            <div className="btn-row">
              <a className="btn btn--primary btn--lg btn--icon" href={CONFIG.links.proposal}>
                {t({ en: 'Get a proposal', ur: 'Proposal hasil karein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
              </a>
              <a className="btn btn--ghost-light btn--lg" href={CONFIG.links.setup}>
                {t({ en: 'Opening an office?', ur: 'Naya office?' })}
              </a>
            </div>
            <ul className="hpanel__points hpanel__points--dark">
              <li><Icon id="i-users" />{t({ en: 'Managed crews with a lead on site', ur: 'Site par team lead ke saath crews' })}</li>
              <li><Icon id="i-pen" />{t({ en: 'Digital sign-off: signature, time, photos', ur: 'Digital sign-off: signature, waqt, photos' })}</li>
              <li><Icon id="i-invoice" />{t({ en: 'One invoice, every branch, every month', ur: 'Har branch ka aik maheenay ka invoice' })}</li>
            </ul>
          </div>
        </div>

        <div className="hpanel hpanel--home">
          <div className="hpanel__inner">
            <span className="hpanel__tag"><Icon id="i-pin" /> {t({ en: 'For homes', ur: 'Gharon ke liye' })}</span>
            <h2 className="hpanel__title">
              {t({ en: 'One verified expert ', ur: 'Aik verified kaarigar ' })}
              <em>{t({ en: 'at your door.', ur: 'aap ke darwaze par.' })}</em>
            </h2>
            <p className="hpanel__sub">
              {t({ en: 'Electrician, plumber, AC, CCTV, carpenter or painter. See the rate first, pay after the job, covered for 30 days.', ur: 'Electrician, plumber, AC, CCTV, carpenter ya painter. Pehle rate dekhein, kaam ke baad payment, 30 din ki warranty.' })}
            </p>
            <div className="btn-row">
              <a className="btn btn--blue btn--lg btn--icon" href={CONFIG.links.app}>
                {t({ en: 'Get the app', ur: 'App hasil karein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
              </a>
              <a className="btn btn--ghost-dark btn--lg" href="#services">
                {t({ en: 'See rates', ur: 'Rates dekhein' })}
              </a>
            </div>
            <ul className="hpanel__points">
              <li><Icon id="i-id" />{t({ en: 'CNIC-checked, rated workers', ur: 'CNIC-checked, rated workers' })}</li>
              <li><Icon id="i-tag" />{t({ en: 'Fixed PKR rates, no haggling', ur: 'Fixed PKR rates, koi mol-tol nahi' })}</li>
              <li><Icon id="i-wallet" />{t({ en: 'Pay only after the job is done', ur: 'Payment sirf kaam ke baad' })}</li>
            </ul>
            <a className="hpanel__earn" href={CONFIG.links.worker} target="_blank" rel="noopener">
              <span className="hpanel__earn-icon"><Icon id="i-trend" /></span>
              <span><b>{t({ en: 'Earn with Karobar Link', ur: 'Karobar Link ke saath kamaayein' })}</b>{t({ en: 'Paid work, training and a career path for skilled young workers', ur: 'Hunarmand naujawanon ke liye kaam, training aur career' })}</span>
              <Icon id="i-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
