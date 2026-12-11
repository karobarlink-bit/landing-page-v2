'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { APP_ROUTES } from '@/lib/appRoutes';
import type { ExpertSummary } from '@/lib/experts/types';
import Portrait from './Portrait';

// Where the drifting portraits sit around the message
const FLOATERS = [
  { top: '14%', left: '6%' },
  { top: '60%', left: '12%' },
  { top: '20%', right: '8%' },
  { top: '66%', right: '13%' },
  { top: '40%', left: '2%' },
  { top: '44%', right: '2%' },
] as const;

// One general invitation; individual profiles have no contact button.
export default function ExpertsCta({ experts }: { experts: ExpertSummary[] }) {
  return (
    <section className="container-wide ex-section" data-motion>
      <motion.div
        className="ex-cta"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 90, damping: 18 }}
      >
        {experts.slice(0, FLOATERS.length).map((expert, i) => (
          <span key={expert.id} className="ex-cta__floater" style={{ ...FLOATERS[i], animationDelay: `${i * -1.1}s` }}>
            <Portrait expert={expert} sizes="56px" className="ex-cta__portrait" />
          </span>
        ))}
        <h2 className="ex-cta__title">Have a project that needs skilled people?</h2>
        <p className="ex-cta__text">Register your business on KarobarLink and tell us what you are working on.</p>
        <a href={APP_ROUTES.registerBusiness} className="btn-accent">
          Register your business
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
