'use client';

import { motion } from 'motion/react';
import { MapPin, Shapes, Users } from 'lucide-react';
import { EASE_OUT } from '@/components/articlenama/MotionProvider';
import { useStatsCounter } from '@/hooks/useStatsCounter';
import { byExperience } from '@/lib/experts/experience';
import type { ExpertSummary } from '@/lib/experts/types';
import Constellation from './Constellation';

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 + i * 0.08, duration: 0.6, ease: EASE_OUT },
  }),
};

function distinct(values: (string | null)[]): number {
  return new Set(values.filter(Boolean)).size;
}

export default function ExpertsHero({ experts }: { experts: ExpertSummary[] }) {
  const stats = [
    { value: experts.length, label: 'experts', Icon: Users },
    { value: distinct(experts.map((e) => e.domain)), label: 'domains', Icon: Shapes },
    { value: distinct(experts.map((e) => e.city)), label: 'cities', Icon: MapPin },
  ];
  const { ref, values } = useStatsCounter(stats);

  return (
    <section className="ex-hero" data-motion>
      <div className="container-wide ex-hero__grid">
        <div className="ex-hero__copy">
          <motion.span className="prelaunch-pill" variants={rise} initial="hidden" animate="show" custom={0}>
            <span className="prelaunch-dot" aria-hidden="true" />
            KarobarLink Expert Network
          </motion.span>

          <h1 className="ex-hero__title">
            <motion.span className="ex-hero__line" variants={rise} initial="hidden" animate="show" custom={1}>
              Our Vetted
            </motion.span>
            <motion.span className="ex-hero__line ex-hero__highlight" variants={rise} initial="hidden" animate="show" custom={2}>
              Experts
            </motion.span>
          </h1>

          <motion.p className="ex-hero__subhead" variants={rise} initial="hidden" animate="show" custom={3}>
            Engineers, builders, strategists and technicians, linked in one network. Meet the people and explore what
            each of them does.
          </motion.p>

          {experts.length > 0 && (
            <motion.div variants={rise} initial="hidden" animate="show" custom={4}>
              <dl ref={ref as React.RefObject<HTMLDListElement>} className="ex-stats">
                {stats.map(({ label, Icon, value }, i) => (
                  <div key={label} className="ex-stat">
                    <dt>
                      <Icon size={15} aria-hidden="true" />
                      {label}
                    </dt>
                    <dd className="tabular">
                      {/* Screen readers get the total, not the count-up */}
                      <span aria-hidden="true">{values[i]}</span>
                      <span className="sr-only">{value}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          )}
        </div>

        {/* The most experienced take the places around the hub */}
        {experts.length > 0 && <Constellation experts={byExperience(experts.filter((e) => !e.isCore))} />}
      </div>
    </section>
  );
}
