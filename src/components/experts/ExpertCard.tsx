'use client';

import { forwardRef } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { domainStyle } from '@/lib/experts/domains';
import type { ExpertSummary } from '@/lib/experts/types';
import Portrait from './Portrait';

/** The experience meter on a card is full at this many years. */
const FULL_METER_YEARS = 25;

// forwardRef: AnimatePresence "popLayout" measures the leaving card.
const ExpertCard = forwardRef<HTMLLIElement, { expert: ExpertSummary }>(function ExpertCard({ expert }, ref) {
  const { short, from, to } = domainStyle(expert.domain);

  return (
    <motion.li
      ref={ref}
      layout
      className="ex-card__item"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
    >
      <Link
        href={`/experts/${expert.slug}`}
        className="ex-card"
        style={{ '--d-from': from, '--d-to': to } as React.CSSProperties}
      >
        <div className="ex-card__top">
          <Portrait expert={expert} sizes="64px" className="ex-card__portrait" />
          {expert.experienceYears !== null ? (
            <span className="ex-years">
              <strong className="tabular">{expert.experienceYears}+</strong>
              <small>years</small>
              <span className="ex-years__meter" aria-hidden="true">
                <span style={{ width: `${Math.min(expert.experienceYears / FULL_METER_YEARS, 1) * 100}%` }} />
              </span>
            </span>
          ) : (
            <span className="ex-card__go" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          )}
        </div>
        <span className="ex-card__domain">{short}</span>
        <h3 className="ex-card__name">{expert.name}</h3>
        {expert.headline && <p className="ex-card__headline">{expert.headline}</p>}

        {expert.specialisations.length > 0 && (
          <ul className="ex-card__chips" aria-label="Specialisations">
            {expert.specialisations.slice(0, 2).map((item) => (
              <li key={item}>{item}</li>
            ))}
            {expert.specialisations.length > 2 && <li>+{expert.specialisations.length - 2}</li>}
          </ul>
        )}

        {expert.city && (
          <div className="ex-card__meta">
            <span>
              <MapPin size={14} aria-hidden="true" />
              {expert.city}
            </span>
          </div>
        )}
      </Link>
    </motion.li>
  );
});

export default ExpertCard;
