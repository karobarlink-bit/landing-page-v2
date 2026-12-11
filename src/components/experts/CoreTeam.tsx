'use client';

import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { domainStyle } from '@/lib/experts/domains';
import type { ExpertSummary } from '@/lib/experts/types';
import Portrait from './Portrait';
import SectionHead from './SectionHead';

const TILT_DEGREES = 7;

/** A card that leans toward the mouse and lights up where it points. */
function CoreCard({ expert, index }: { expert: ExpertSummary; index: number }) {
  const reduceMotion = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 220, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 220, damping: 18 });
  const { short } = domainStyle(expert.domain);

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    // Touch and pen scroll the page; only a mouse tilts the card.
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    event.currentTarget.style.setProperty('--spot-x', `${x * 100}%`);
    event.currentTarget.style.setProperty('--spot-y', `${y * 100}%`);
    if (reduceMotion) return;
    tiltX.set((0.5 - y) * TILT_DEGREES);
    tiltY.set((x - 0.5) * TILT_DEGREES);
  }

  function onPointerLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <motion.li
      className="ex-core__item"
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 3) * 0.1, type: 'spring', stiffness: 110, damping: 17 }}
    >
      <motion.div
        className="ex-core__tilt"
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <Link href={`/experts/${expert.slug}`} className="ex-core__card">
          <div className="ex-core__media">
            <Portrait expert={expert} sizes="(min-width: 1024px) 420px, (min-width: 720px) 50vw, 100vw" />
            <span className="ex-core__tag">{short}</span>
            {expert.specialisations.length > 0 && (
              <ul className="ex-core__skills" aria-label="Specialisations">
                {expert.specialisations.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="ex-core__body">
            <h3 className="ex-core__name">{expert.name}</h3>
            {expert.headline && <p className="ex-core__headline">{expert.headline}</p>}
            <div className="ex-core__foot">
              {expert.city && (
                <span className="ex-core__city">
                  <MapPin size={14} aria-hidden="true" />
                  {expert.city}
                </span>
              )}
              <span className="ex-core__go">
                View profile
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.li>
  );
}

export default function CoreTeam({ experts }: { experts: ExpertSummary[] }) {
  return (
    <section className="container-wide ex-section" aria-label="Core team">
      <SectionHead
        overline="Core team"
        title="The people behind KarobarLink"
        text="Design, product, growth and engineering — the team at the centre of the network."
      />
      <ul className="ex-core">
        {experts.map((expert, i) => (
          <CoreCard key={expert.id} expert={expert} index={i} />
        ))}
      </ul>
    </section>
  );
}
