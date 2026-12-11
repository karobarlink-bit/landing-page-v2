'use client';

import { useStatsCounter } from '@/hooks/useStatsCounter';
import { STATS, MARQUEE_CITIES } from '@/lib/data';

// Duplicate cities array once for seamless infinite scroll
const MARQUEE_ITEMS = [...MARQUEE_CITIES, ...MARQUEE_CITIES];

export default function StatsBandSection() {
  const { ref, values } = useStatsCounter(STATS);

  return (
    <section
      id="cities"
      className="stats-band"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="stats-band__noise">
        {/* Scrolling city marquee */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {MARQUEE_ITEMS.map((item, i) => (
              <span
                key={`${i}-${item.label}`}
                className={`marquee__item${item.soon ? ' is-soon' : ''}`}
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* Animated stat counters */}
        <div className="container stats-grid">
          {STATS.map((stat, index) => (
            <div className="stat-block" key={stat.label}>
              <div className="stat-block__number">
                {values[index].toLocaleString('en-PK')}
                {stat.suffix}
              </div>
              <div className="stat-block__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
