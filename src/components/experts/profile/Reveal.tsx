'use client';

import { motion } from 'motion/react';

const pop = {
  hidden: { opacity: 0, y: 14, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 240, damping: 20 } },
};

/** A titled block of the profile that rises in as it's scrolled to. */
export function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section
      className="ex-block"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
    >
      <h2 className="ex-block__title">{title}</h2>
      {children}
    </motion.section>
  );
}

/** A list whose items pop in one after another. */
export function PopList({ items, className, label }: { items: string[]; className: string; label?: string }) {
  // Long lists share the same total time, so the last item isn't kept waiting.
  const group = { show: { transition: { staggerChildren: Math.min(0.05, 0.7 / items.length), delayChildren: 0.08 } } };

  return (
    <motion.ul
      className={className}
      aria-label={label}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-30px' }}
      variants={group}
    >
      {items.map((item) => (
        <motion.li key={item} variants={pop}>
          {item}
        </motion.li>
      ))}
    </motion.ul>
  );
}
