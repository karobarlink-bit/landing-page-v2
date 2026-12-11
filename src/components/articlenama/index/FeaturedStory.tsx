'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { formatArticleDate, pickLocale } from '@/lib/articles/locale';
import type { ArticleSummary, Locale } from '@/lib/articles/types';
import ArticleCover from '../ArticleCover';

export default function FeaturedStory({ article, locale }: { article: ArticleSummary; locale: Locale }) {
  const copy = ARTICLENAMA_COPY[locale];
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // Image drifts against the scroll while the card is on screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const { category, author } = article;

  return (
    <section className="container-wide an-featured-wrap">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 90, damping: 18 }}
      >
        <Link
          href={`/articlenama/${article.slug}`}
          className="an-featured"
          style={{ '--cat-from': category.gradient.from, '--cat-to': category.gradient.to } as React.CSSProperties}
        >
          <div className="an-featured__media">
            <motion.div className="an-featured__parallax" style={{ y: reduceMotion ? 0 : imageY }}>
              <ArticleCover
                cover={article.cover}
                category={category}
                sizes="(min-width: 1024px) 720px, 100vw"
                priority
              />
            </motion.div>
            <span className="an-featured__ribbon">
              <Sparkles size={14} aria-hidden="true" />
              {copy.index.featured}
            </span>
          </div>

          <div className="an-featured__body">
            <span className="an-featured__kicker">
              {pickLocale(category.label, locale)}
              <span aria-hidden="true"> · </span>
              {copy.format[article.format]}
            </span>
            <h2 className="an-featured__title">{pickLocale(article.title, locale)}</h2>
            <p className="an-featured__dek">{pickLocale(article.dek, locale)}</p>

            <div className="an-featured__footer">
              <div className="an-featured__author">
                <Avatar name={author.name} size="md" tone={author.tone} />
                <div>
                  <div className="an-featured__name">{author.name}</div>
                  <div className="an-featured__date">
                    {formatArticleDate(article.publishedAt, locale)}
                    <span aria-hidden="true"> · </span>
                    {copy.minRead(pickLocale(article.readingMinutes, locale))}
                  </div>
                </div>
              </div>
              <span className="an-featured__cta">
                {copy.readArticle}
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </section>
  );
}
