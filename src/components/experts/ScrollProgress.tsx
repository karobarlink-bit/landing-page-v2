'use client';

import { motion, useScroll, useSpring } from 'motion/react';

/** A thin bar along the top showing how far down the page you are. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return <motion.div className="ex-progress" style={{ scaleX }} aria-hidden="true" />;
}
