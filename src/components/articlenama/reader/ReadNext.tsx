'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { pickLocale } from '@/lib/articles/locale';
import type { ArticleSummary, Locale } from '@/lib/articles/types';
import ArticleCard from '../ArticleCard';
import ArticleCover from '../ArticleCover';
import SectionHeading from '../index/SectionHeading';

interface ReadNextProps {
  related: ArticleSummary[];
  newer: ArticleSummary | null;
  older: ArticleSummary | null;
  locale: Locale;
}

function AdjacentCard({
  article,
  label,
  direction,
  locale,
}: {
  article: ArticleSummary;
  label: string;
  direction: 'newer' | 'older';
  locale: Locale;
}) {
  const Arrow = direction === 'newer' ? ArrowLeft : ArrowRight;
  return (
    <motion.div
      initial={{ opacity: 0, x: direction === 'newer' ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
    >
      <Link href={`/articlenama/${article.slug}`} className={`an-adjacent an-adjacent--${direction}`}>
        <span className="an-adjacent__thumb">
          <ArticleCover cover={article.cover} category={article.category} sizes="96px" />
        </span>
        <span className="an-adjacent__text">
          <span className="an-adjacent__label">
            {direction === 'newer' && <Arrow size={14} aria-hidden="true" />}
            {label}
            {direction === 'older' && <Arrow size={14} aria-hidden="true" />}
          </span>
          <span className="an-adjacent__title">{pickLocale(article.title, locale)}</span>
        </span>
      </Link>
    </motion.div>
  );
}

export default function ReadNext({ related, newer, older, locale }: ReadNextProps) {
  const copy = ARTICLENAMA_COPY[locale];

  return (
    <section className="an-readnext" aria-label={copy.reader.keepReading}>
      <div className="container-wide">
        {(newer || older) && (
          <div className="an-adjacent-row">
            {newer ? <AdjacentCard article={newer} label={copy.reader.newer} direction="newer" locale={locale} /> : <span />}
            {older ? <AdjacentCard article={older} label={copy.reader.older} direction="older" locale={locale} /> : <span />}
          </div>
        )}

        {related.length > 0 && (
          <>
            <SectionHeading overline={copy.reader.keepReadingOverline} title={copy.reader.keepReading} />
            <div className="an-related">
              {related.map((article, i) => (
                <motion.div
                  key={article.slug}
                  className="an-related__cell"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 120, damping: 18 }}
                >
                  <ArticleCard article={article} />
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
