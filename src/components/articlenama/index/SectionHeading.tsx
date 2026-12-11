'use client';

import { motion } from 'motion/react';

interface SectionHeadingProps {
  overline: string;
  title: string;
  text?: string;
  /** Light text for dark bands */
  inverted?: boolean;
  children?: React.ReactNode;
}

/** Overline + title (+ optional text and actions) that rise in on scroll. */
export default function SectionHeading({ overline, title, text, inverted = false, children }: SectionHeadingProps) {
  return (
    <motion.div
      className={`an-section-head${inverted ? ' an-section-head--inverted' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
    >
      <div>
        <div className="section-overline">{overline}</div>
        <h2 className="an-section-head__title">{title}</h2>
        {text && <p className="an-section-head__text">{text}</p>}
      </div>
      {children && <div className="an-section-head__actions">{children}</div>}
    </motion.div>
  );
}
