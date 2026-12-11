'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { useBooking } from './BookingContext';
import { CONFIG } from './data';

export default function FinalCTA() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const ref = useReveal<HTMLDivElement>(0);
  const { openBooking } = useBooking();

  return (
    <section className="section section--compact" aria-labelledby="final-title">
      <div className="wrap" ref={scaleRef}>
        <div className="final" data-reveal ref={ref}>
          <div className="final__glow" aria-hidden="true" />
          <h2 id="final-title">Your next home job, done right the first time.</h2>
          <p>Book in about two minutes. See the price first, pay after, and stay covered for 30 days.</p>
          <div className="btn-row btn-row--center">
            <a
              className="btn btn--primary btn--lg btn--icon"
              href={CONFIG.links.book}
              onClick={(e) => { e.preventDefault(); openBooking(); }}
            >
              Book a service <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
            </a>
            <a className="btn btn--blue btn--lg" href={CONFIG.links.worker} target="_blank" rel="noopener">
              Join as a worker
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
