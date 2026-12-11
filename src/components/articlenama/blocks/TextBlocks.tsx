'use client';

import { motion } from 'motion/react';
import { Check, Link2 } from 'lucide-react';
import type { InlineText as InlineTextValue, ListStyle } from '@/lib/articles/types';
import InlineText from './InlineText';

export function ParagraphBlock({ text, lead }: { text: InlineTextValue; lead?: boolean }) {
  return (
    <p className={`an-p${lead ? ' an-p--lead' : ''}`}>
      <InlineText text={text} />
    </p>
  );
}

export function HeadingBlock({ id, text, anchorLabel }: { id: string; text: string; anchorLabel: string }) {
  return (
    <h2 id={id} className="an-h2">
      {text}
      <a href={`#${id}`} className="an-h2__anchor" aria-label={anchorLabel}>
        <Link2 size={18} aria-hidden="true" />
      </a>
    </h2>
  );
}

export function SubheadingBlock({ text }: { text: string }) {
  return <h3 className="an-h3">{text}</h3>;
}

const listItem = {
  hidden: { opacity: 0, x: -14 },
  show: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 220, damping: 22 } },
};

const checkMark = {
  hidden: { scale: 0, rotate: -45 },
  show: { scale: 1, rotate: 0, transition: { type: 'spring' as const, stiffness: 420, damping: 16, delay: 0.12 } },
};

export function ListBlock({ style, items }: { style: ListStyle; items: InlineTextValue[] }) {
  const Tag = style === 'number' ? motion.ol : motion.ul;
  return (
    <Tag
      className={`an-list an-list--${style}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={{ show: { transition: { staggerChildren: style === 'check' ? 0.09 : 0.06 } } }}
    >
      {items.map((item, i) => (
        <motion.li key={i} variants={listItem}>
          {style === 'check' && (
            <motion.span className="an-list__check" aria-hidden="true" variants={checkMark}>
              <Check size={14} strokeWidth={3} />
            </motion.span>
          )}
          <span>
            <InlineText text={item} />
          </span>
        </motion.li>
      ))}
    </Tag>
  );
}

export function DividerBlock() {
  return (
    <motion.div
      className="an-divider"
      role="separator"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{ show: { transition: { staggerChildren: 0.1 } } }}
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 400, damping: 14 } } }}
        />
      ))}
    </motion.div>
  );
}
