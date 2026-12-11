'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lightbulb } from 'lucide-react';

const ROTATE_MS = 4500;

/** Navy tile that cycles through short facts; pauses while hovered or focused. */
export default function TipTile({ label, tips }: { label: string; tips: string[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || tips.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % tips.length), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused, tips.length]);

  return (
    <div
      className="an-tip"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="an-tip__icon" aria-hidden="true">
        <Lightbulb size={22} />
      </span>
      <p className="an-tip__label">{label}</p>

      <div className="an-tip__stage" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={index}
            className="an-tip__text"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35 }}
          >
            {tips[index]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="an-tip__dots">
        {tips.map((tip, i) => (
          <button
            key={tip}
            type="button"
            className={`an-tip__dot${i === index ? ' is-active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`${label} ${i + 1}`}
            aria-pressed={i === index}
          />
        ))}
      </div>
    </div>
  );
}
