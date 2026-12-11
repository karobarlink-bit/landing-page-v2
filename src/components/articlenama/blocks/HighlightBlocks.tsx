'use client';

import { motion } from 'motion/react';
import { AlertTriangle, ArrowRight, Banknote, Lightbulb, ListChecks, Quote } from 'lucide-react';
import type { CalloutTone, CtaAudience, InlineText as InlineTextValue, StatItem } from '@/lib/articles/types';
import { APP_ROUTES } from '@/lib/appRoutes';
import { decimalsOf, useStatsCounter } from '@/hooks/useStatsCounter';
import InlineText from './InlineText';

const spring = { type: 'spring' as const, stiffness: 140, damping: 18 };

export function QuoteBlock({ text, attribution, role }: { text: string; attribution?: string; role?: string }) {
  return (
    <motion.figure
      className="an-quote"
      initial={{ opacity: 0, y: 30, rotate: -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={spring}
    >
      <motion.span
        className="an-quote__mark"
        initial={{ scale: 0, rotate: -30 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 380, damping: 14, delay: 0.2 }}
        aria-hidden="true"
      >
        <Quote size={40} />
      </motion.span>
      <blockquote>
        <p>{text}</p>
      </blockquote>
      {attribution && (
        <figcaption>
          <strong>{attribution}</strong>
          {role && <span>{role}</span>}
        </figcaption>
      )}
    </motion.figure>
  );
}

const CALLOUT_ICON = { tip: Lightbulb, warning: AlertTriangle, money: Banknote } as const;

export function CalloutBlock({
  tone,
  title,
  text,
  label,
}: {
  tone: CalloutTone;
  title?: string;
  text: InlineTextValue;
  /** Fallback heading from the UI copy, e.g. "Tip" */
  label: string;
}) {
  const Icon = CALLOUT_ICON[tone];
  return (
    <motion.aside
      className={`an-callout an-callout--${tone}`}
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={spring}
    >
      <motion.span
        className="an-callout__icon"
        aria-hidden="true"
        initial={{ rotate: -20, scale: 0.6 }}
        whileInView={{ rotate: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.15 }}
      >
        <Icon size={20} />
      </motion.span>
      <div>
        <p className="an-callout__title">{title ?? label}</p>
        <p className="an-callout__text">
          <InlineText text={text} />
        </p>
      </div>
    </motion.aside>
  );
}

function formatStat(item: StatItem, value: number): string {
  const decimals = decimalsOf(item.value);
  const number = value.toLocaleString('en-PK', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${item.prefix ?? ''}${number}${item.suffix ?? ''}`;
}

export function StatsBlock({ items, note }: { items: StatItem[]; note?: string }) {
  const { ref, values } = useStatsCounter(items);

  return (
    <div className="an-stats" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="an-stats__grid">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            className="an-stats__item"
            initial={{ opacity: 0, y: 24, rotate: i % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ ...spring, delay: i * 0.08 }}
          >
            {/* Final value for screen readers; the animated one is visual only */}
            <span className="sr-only">{formatStat(item, item.value)}</span>
            <div className="an-stats__value tabular" aria-hidden="true">{formatStat(item, values[i])}</div>
            <div className="an-stats__label">{item.label}</div>
          </motion.div>
        ))}
      </div>
      {note && <p className="an-stats__note">{note}</p>}
    </div>
  );
}

export function TakeawaysBlock({ items, title }: { items: InlineTextValue[]; title: string }) {
  return (
    <motion.aside
      className="an-takeaways"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
    >
      <p className="an-takeaways__title">
        <ListChecks size={18} aria-hidden="true" />
        {title}
      </p>
      <ul>
        {items.map((item, i) => (
          <motion.li
            key={i}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          >
            <InlineText text={item} />
          </motion.li>
        ))}
      </ul>
    </motion.aside>
  );
}

export function TableBlock({ caption, columns, rows }: { caption?: string; columns: string[]; rows: string[][] }) {
  return (
    <motion.div
      className="an-table-wrap"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={spring}
    >
      <table className="an-table">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col, c) => <th key={`${c}-${col}`} scope="col">{col}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) =>
                c === 0
                  ? <th key={c} scope="row">{cell}</th>
                  : <td key={c}>{cell}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}

// CTAs store an audience, not a URL, so links stay in sync with APP_ROUTES.
const CTA_HREF: Record<CtaAudience, string> = {
  worker:   APP_ROUTES.registerCandidate,
  client:   APP_ROUTES.registerClient,
  business: APP_ROUTES.registerBusiness,
};

export function CtaBlock({
  audience,
  title,
  text,
  label,
}: {
  audience: CtaAudience;
  title: string;
  text: string;
  label: string;
}) {
  return (
    <motion.aside
      className={`an-cta an-cta--${audience}`}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={spring}
    >
      <div>
        <p className="an-cta__title">{title}</p>
        <p className="an-cta__text">{text}</p>
      </div>
      <a href={CTA_HREF[audience]} className="btn-accent">
        {label}
        <ArrowRight size={18} aria-hidden="true" />
      </a>
    </motion.aside>
  );
}
