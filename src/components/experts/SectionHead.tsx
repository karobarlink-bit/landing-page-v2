'use client';

import { motion } from 'motion/react';

/** Overline, title and a line of text that rise in on scroll. */
export default function SectionHead({ overline, title, text }: { overline: string; title: string; text: string }) {
  return (
    <motion.div
      className="ex-head"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
    >
      <div className="section-overline">{overline}</div>
      <h2 className="ex-head__title">{title}</h2>
      <p className="ex-head__text">{text}</p>
    </motion.div>
  );
}
