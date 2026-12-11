'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Briefcase, MapPin, Star } from 'lucide-react';
import { EASE_OUT } from '@/components/articlenama/MotionProvider';
import { domainStyle } from '@/lib/experts/domains';
import type { Expert } from '@/lib/experts/types';
import Portrait from '../Portrait';

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.07, duration: 0.55, ease: EASE_OUT },
  }),
};

/** "Dec 2025", read from the date's own parts so no timezone can shift it. */
function monthYear(date: string): string {
  const [year, month] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** What a portfolio link points to, in words. */
function linkLabel(url: string): string {
  if (url.includes('linkedin.com')) return 'LinkedIn profile';
  if (url.includes('github.com')) return 'GitHub profile';
  return 'Portfolio';
}

export default function ProfileHero({ expert }: { expert: Expert }) {
  const { from, to } = domainStyle(expert.domain);
  const place = [expert.city, expert.country].filter(Boolean).join(', ');

  return (
    <header className="ex-profile-hero" data-motion style={{ '--d-from': from, '--d-to': to } as React.CSSProperties}>
      <span className="ex-profile-hero__ring ex-profile-hero__ring--lg" aria-hidden="true" />
      <span className="ex-profile-hero__ring ex-profile-hero__ring--sm" aria-hidden="true" />

      <div className="container-wide ex-profile-hero__inner">
        <Link href="/experts" className="ex-back">
          <ArrowLeft size={16} aria-hidden="true" />
          All experts
        </Link>

        <div className="ex-profile-hero__grid">
          <motion.div
            className="ex-profile-hero__art"
            initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ type: 'spring', stiffness: 160, damping: 15 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
          >
            <Portrait expert={expert} sizes="240px" className="ex-profile-hero__portrait" />
          </motion.div>

          <div className="ex-profile-hero__copy">
            <motion.div className="ex-profile-hero__tags" variants={rise} initial="hidden" animate="show" custom={0}>
              {expert.isCore && (
                <span className="ex-tag ex-tag--core">
                  <Star size={13} aria-hidden="true" />
                  Core team
                </span>
              )}
              <span className="ex-tag">{expert.domain}</span>
            </motion.div>

            <motion.h1 className="ex-profile-hero__name" variants={rise} initial="hidden" animate="show" custom={1}>
              {expert.name}
            </motion.h1>

            {expert.headline && (
              <motion.p className="ex-profile-hero__headline" variants={rise} initial="hidden" animate="show" custom={2}>
                {expert.headline}
              </motion.p>
            )}

            <motion.div className="ex-profile-hero__facts" variants={rise} initial="hidden" animate="show" custom={3}>
              {expert.experienceYears !== null && (
                <span className="ex-fact">
                  <Briefcase size={15} aria-hidden="true" />
                  {expert.experienceYears}+ years
                  {expert.experienceAsOf && <small>as of {monthYear(expert.experienceAsOf)}</small>}
                </span>
              )}
              {place && (
                <span className="ex-fact">
                  <MapPin size={15} aria-hidden="true" />
                  {place}
                </span>
              )}
              {expert.portfolioUrl && (
                <a className="ex-fact ex-fact--link" href={expert.portfolioUrl} target="_blank" rel="noopener noreferrer">
                  {linkLabel(expert.portfolioUrl)}
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  );
}
