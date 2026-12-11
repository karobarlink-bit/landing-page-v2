'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import type { RefObject } from 'react';

/** Thin blue→yellow bar under the sticky header, tracking the article body. */
export default function ReadingProgress({ target }: { target: RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ['start 72px', 'end end'] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return <motion.div className="an-progress" style={{ scaleX }} aria-hidden="true" />;
}
