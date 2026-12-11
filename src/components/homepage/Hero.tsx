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

        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="pill pill--glass">
              <span className="live-dot" aria-hidden="true" />{' '}
              {t({
                en: 'Offices · Schools · Clinics · Retail · Islamabad & Rawalpindi',
                ur: 'Offices · Schools · Clinics · Retail · Islamabad aur Rawalpindi',
              })}
            </p>
            <h1 id="hero-title">
              {t({ en: 'Built, fitted and kept running. ', ur: 'Banaya, fit kiya, chalta rakha. ' })}
              <em>{t({ en: 'By one accountable team.', ur: 'Aik zimmedar team ke saath.' })}</em>
            </h1>
            <p className="hero__sub">
              {t({
                en: 'KarobarLink puts managed crews of verified electricians, plumbers, AC, CCTV, carpentry and paint specialists on your site, with a team lead who owns the result, a fixed scope agreed upfront, and a digital sign-off before anyone gets paid.',
                ur: 'KarobarLink aap ki site par verified electricians, plumbers, AC, CCTV, carpentry aur paint ki managed crew bhejta hai. Aik team lead jo nateeje ka zimmedar ho, pehle se tay scope, aur payment se pehle digital sign-off.',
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

            <div className="hero__alt">
              <a className="link-light" href="#homes">
                {t({ en: 'Need one expert at home? Get the app', ur: 'Ghar ke liye aik kaarigar? App hasil karein' })} <Icon id="i-arrow" />
              </a>
              <a className="link-light" href="#workers">
                {t({ en: 'Skilled and ready to work? Join free', ur: 'Hunar hai? Muft judiye' })} <Icon id="i-arrow" />
              </a>
            </div>
          </div>

          <aside className="hero__cards" aria-label="Sample site proposal">
            <div className="propcard">
              <div className="propcard__top">
                <span className="tag tag--green"><span className="live-dot live-dot--sm" /> {t({ en: 'Signed off', ur: 'Signed off' })}</span>
                <span className="jobcard__id">PROPOSAL · BA-0412</span>
              </div>
              <p className="propcard__title">{t({ en: 'Floor 3 fit-out, Blue Area', ur: 'Floor 3 fit-out, Blue Area' })}</p>
              <ul className="propcard__team" aria-label="Recommended team">
                <li><span className="avatar avatar--yellow">TL</span><div><b>Team lead</b><small>Site owner, daily report</small></div></li>
                <li><span className="avatar avatar--blue">EL</span><div><b>2 electricians</b><small>Lighting, power, DB</small></div></li>
                <li><span className="avatar avatar--blue">AC</span><div><b>AC technician</b><small>4 split units</small></div></li>
                <li><span className="avatar avatar--blue">CP</span><div><b>Carpenter</b><small>18 workstations</small></div></li>
              </ul>
              <div className="propcard__sign">
                <svg viewBox="0 0 160 40" aria-hidden="true"><path d="M4 30c10-2 14-22 22-22s-4 26 6 26 10-20 18-20-2 18 8 18 12-14 20-14 4 10 12 10 14-8 24-10 18 2 42-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                <span>{t({ en: 'Site in-charge · 14:20 · 12 photos', ur: 'Site in-charge · 14:20 · 12 photos' })}</span>
              </div>
              <div className="jobcard__price"><span>{t({ en: 'Fixed scope · 3 days', ur: 'Fixed scope · 3 din' })}</span><b>{t({ en: 'One invoice', ur: 'Aik invoice' })}</b></div>
            </div>
          </aside>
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
