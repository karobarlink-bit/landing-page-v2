'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { CONFIG } from './data';

const BAR_HEIGHTS = [40, 65, 30, 80, 55, 95, 70];

export default function Workers() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const copyRef = useReveal<HTMLDivElement>(0);
  const visualRef = useReveal<HTMLDivElement>(0);

  return (
    <section className="section section--flush" id="workers" aria-labelledby="workers-title">
      <div className="wrap" ref={scaleRef}>
        <div className="workers">
          <div className="workers__copy" data-reveal ref={copyRef}>
            <p className="eyebrow eyebrow--light">For skilled technicians</p>
            <h2 id="workers-title">Are you a skilled technician? <span className="hl-yellow">Get work without the middleman.</span></h2>
            <p className="lead lead--light">Plumbers, electricians, AC and geyser technicians, carpenters, painters — join KarobarLink free and get job alerts from your own area.</p>
            <ul className="perks">
              <li><span className="perks__big">90%</span><span>of every job is yours, straight to your wallet</span></li>
              <li><Icon id="i-bell" /><span>Alerts for jobs in the areas you choose</span></li>
              <li><Icon id="i-trend" /><span>Grow your level, get more and better jobs</span></li>
              <li><Icon id="i-wallet" /><span>Withdraw to JazzCash, Easypaisa or bank</span></li>
            </ul>
            <p className="workers__need"><b>To join you need:</b> your CNIC, a smartphone, and 2 photos or a short video of your work.</p>
            <div className="btn-row">
              <a className="btn btn--primary btn--icon" href={CONFIG.links.worker} target="_blank" rel="noopener">
                Join as a worker <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
              </a>
              <a className="btn btn--ghost-light" href="#faq" data-faq-tab="workers">Worker FAQs</a>
            </div>
          </div>
          <div className="workers__visual" data-reveal ref={visualRef}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/worker-craft-900.webp"
              srcSet="/images/worker-craft-900.webp 900w, /images/worker-craft-1800.webp 1800w"
              sizes="(max-width: 960px) 100vw, 600px"
              alt="Craftsman working carefully on a wooden piece at his workbench"
              width={1800}
              height={1200}
              loading="lazy"
            />
            <div className="earncard">
              <p className="earncard__label">Earnings this week</p>
              <p className="earncard__num">PKR 28,500</p>
              <p className="earncard__sub">6 jobs completed · paid to JazzCash</p>
              <div className="earncard__bars" aria-hidden="true">
                {BAR_HEIGHTS.map((h, i) => (
                  <i key={i} style={{ '--h': `${h}%` } as React.CSSProperties} />
                ))}
              </div>
            </div>
            <div className="alertcard">
              <span className="alertcard__icon"><Icon id="i-bell" /></span>
              <div><b>New job near you</b><small>AC service · G-11 · you earn PKR 2,250</small></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
