'use client';

import { Icon } from './IconSprite';
import { useBooking } from './BookingContext';
import { CONFIG } from './data';

export default function MobileBar() {
  const { openBooking } = useBooking();

  return (
    <div className="mobilebar" aria-hidden="true">
      <a
        className="btn btn--blue"
        href={CONFIG.links.worker}
        target="_blank"
        rel="noopener"
        tabIndex={-1}
      >
        Join as a worker
      </a>
      <a
        className="btn btn--primary btn--icon"
        href={CONFIG.links.book}
        tabIndex={-1}
        onClick={(e) => { e.preventDefault(); openBooking(); }}
      >
        Book a service <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
      </a>
    </div>
  );
}
