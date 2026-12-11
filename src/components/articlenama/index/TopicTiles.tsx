'use client';

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { pickLocale } from '@/lib/articles/locale';
import type { Category, CategoryId, Locale } from '@/lib/articles/types';
import { getCategoryIcon } from '../icons';
import SectionHeading from './SectionHeading';

interface TopicTilesProps {
  categories: Category[];
  counts: Record<string, number>;
  locale: Locale;
  onSelectTopic: (id: CategoryId) => void;
}

export default function TopicTiles({ categories, counts, locale, onSelectTopic }: TopicTilesProps) {
  const copy = ARTICLENAMA_COPY[locale];

  return (
    <section className="container-wide an-topics">
      <SectionHeading overline={copy.index.topicsOverline} title={copy.index.topicsTitle} />

      <div className="an-topics__grid">
        {categories.map((category, i) => {
          const Icon = getCategoryIcon(category.icon);
          return (
            <motion.button
              key={category.id}
              type="button"
              className="an-topic"
              style={{ '--cat-from': category.gradient.from, '--cat-to': category.gradient.to } as React.CSSProperties}
              onClick={() => onSelectTopic(category.id)}
              initial={{ opacity: 0, y: 30, rotate: i % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, type: 'spring', stiffness: 140, damping: 16 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="an-topic__icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <span className="an-topic__label">{pickLocale(category.label, locale)}</span>
              <span className="an-topic__text">{pickLocale(category.description, locale)}</span>
              <span className="an-topic__footer">
                <span className="tabular">{copy.index.articleCount(counts[category.id] ?? 0)}</span>
                <ArrowUpRight size={18} aria-hidden="true" className="an-topic__arrow" />
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
