'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import KLMark from '@/components/ui/KLMark';
import { domainStyle } from '@/lib/experts/domains';
import type { ExpertSummary } from '@/lib/experts/types';
import Portrait from './Portrait';

// Spots for the constellation, in percent of the art box. Every node is
// linked to the hub in the middle; neighbours are linked to each other.
const SPOTS = [
  { x: 50, y: 9 },
  { x: 87, y: 33 },
  { x: 77, y: 83 },
  { x: 23, y: 83 },
  { x: 13, y: 33 },
] as const;

// Gaps between the nodes where skill chips drift
const CHIP_SPOTS = [
  { x: 77, y: 8 },
  { x: 91, y: 62 },
  { x: 50, y: 97 },
  { x: 9, y: 62 },
  { x: 22, y: 8 },
] as const;

const HUB = { x: 50, y: 50 };

/** Short specialisations from across the network, one per expert at most. */
function chipLabels(experts: ExpertSummary[]): string[] {
  const labels = experts
    .map((expert) => expert.specialisations.find((item) => item.length <= 16))
    .filter((item): item is string => Boolean(item));
  return Array.from(new Set(labels)).slice(0, CHIP_SPOTS.length);
}

export default function Constellation({ experts }: { experts: ExpertSummary[] }) {
  const nodes = experts.slice(0, SPOTS.length);
  const [active, setActive] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  // The mouse position, from -0.5 to 0.5, drives a little depth.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 90, damping: 18 });
  const y = useSpring(pointerY, { stiffness: 90, damping: 18 });
  const chipX = useTransform(x, (v) => v * -34);
  const chipY = useTransform(y, (v) => v * -34);
  const hubX = useTransform(x, (v) => v * 16);
  const hubY = useTransform(y, (v) => v * 16);

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - box.left) / box.width - 0.5);
    pointerY.set((event.clientY - box.top) / box.height - 0.5);
  }

  function onPointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const links = [
    ...nodes.map((_, i) => ({ a: HUB, b: SPOTS[i], node: i, hub: true })),
    ...nodes.map((_, i) => ({ a: SPOTS[i], b: SPOTS[(i + 1) % nodes.length], node: i, hub: false })),
  ];

  return (
    <div className="ex-orbit" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <span className="ex-orbit__ring ex-orbit__ring--outer" aria-hidden="true" />
      <span className="ex-orbit__ring ex-orbit__ring--inner" aria-hidden="true" />

      <svg className="ex-orbit__links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {links.map(({ a, b, node, hub }, i) => (
          <motion.line
            key={i}
            x1={a.x} y1={a.y} x2={b.x} y2={b.y}
            className={`ex-orbit__link${hub ? '' : ' ex-orbit__link--rim'}${hub && active === node ? ' is-active' : ''}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.07 }}
          />
        ))}
      </svg>

      {/* Pulses of light travelling from the hub to each person */}
      {nodes.map((expert, i) => (
        <span
          key={expert.id}
          className={`ex-pulse ex-pulse--${i}`}
          aria-hidden="true"
          style={{ animationDelay: `${1.2 + i * 0.55}s` }}
        />
      ))}

      <motion.div className="ex-orbit__chips" style={{ x: chipX, y: chipY }} aria-hidden="true">
        {chipLabels(experts.slice(SPOTS.length)).map((label, i) => (
          <span
            key={label}
            className="ex-orbit__chip-slot"
            style={{ left: `${CHIP_SPOTS[i].x}%`, top: `${CHIP_SPOTS[i].y}%`, animationDelay: `${i * -1.7}s` }}
          >
            <motion.span
              className="ex-orbit__chip"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.12, type: 'spring', stiffness: 220, damping: 16 }}
            >
              {label}
            </motion.span>
          </span>
        ))}
      </motion.div>

      <motion.div className="ex-orbit__hub-slot" style={{ x: hubX, y: hubY }}>
        <motion.div
          className="ex-orbit__hub"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.25, type: 'spring', stiffness: 220, damping: 14 }}
        >
          <KLMark size={52} />
        </motion.div>
      </motion.div>

      {nodes.map((expert, i) => (
        // The slot is positioned by CSS; motion animates what's inside it.
        <div key={expert.id} className="ex-orbit__slot" style={{ left: `${SPOTS[i].x}%`, top: `${SPOTS[i].y}%` }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.1, type: 'spring', stiffness: 240, damping: 15 }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => setActive(i)}
            onHoverEnd={() => setActive(null)}
          >
            <Link
              href={`/experts/${expert.slug}`}
              className="ex-node"
              style={{ animationDelay: `${i * -1.3}s` }}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <Portrait expert={expert} sizes="72px" className="ex-node__portrait" />
              <span className="ex-node__role">
                {expert.experienceYears !== null && <strong>{expert.experienceYears}+ years</strong>}
                {domainStyle(expert.domain).short}
              </span>
              {/* Not shown, but tells screen readers whose profile this opens */}
              <span className="sr-only">{expert.name}</span>
            </Link>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
