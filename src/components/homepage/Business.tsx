'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { CONFIG } from './data';

export default function Business() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const ref = useReveal<HTMLDivElement>(0);

  return (
    <section className="section section--compact" id="business" aria-labelledby="business-title">
      <div className="wrap" ref={scaleRef}>
        <div className="biz" data-reveal ref={ref}>
          <div className="biz__copy">
            <p className="eyebrow">For offices &amp; businesses</p>
            <h2 id="business-title">One team for every site. One invoice a month.</h2>
            <p className="lead">Offices, schools, clinics and shops get a recommended team of workers, a team-lead check-in, a digital sign-off by your site in-charge, and a single monthly invoice across branches.</p>
          </div>
          <ul className="biz__list">
            <li><Icon id="i-users" /><span><b>Recommended teams</b>matched to your job, site and timing</span></li>
            <li><Icon id="i-pen" /><span><b>Digital sign-off</b>signature, time and photos stored together</span></li>
            <li><Icon id="i-invoice" /><span><b>Monthly invoicing</b>every visit recorded, one bill</span></li>
          </ul>
          <a className="btn btn--blue btn--icon biz__cta" href={CONFIG.links.business} target="_blank" rel="noopener">
            Set up a business account <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
