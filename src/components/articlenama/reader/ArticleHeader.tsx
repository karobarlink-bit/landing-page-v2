'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, Clock, Languages } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { formatArticleDate, pickLocale } from '@/lib/articles/locale';
import type { ArticleContent, Locale, ResolvedArticle } from '@/lib/articles/types';
import { EASE_OUT } from '../MotionProvider';
import ArticleCover from '../ArticleCover';
import LanguageSwitch from '../LanguageSwitch';
import { getCategoryIcon } from '../icons';

interface ArticleHeaderProps {
  article: ResolvedArticle;
  content: ArticleContent;
  /** UI language */
  locale: Locale;
  /** Language the content is actually shown in (falls back to EN) */
  contentLocale: Locale;
  isTranslated: boolean;
}

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.05 + i * 0.07, duration: 0.6, ease: EASE_OUT } }),
};

export default function ArticleHeader({ article, content, locale, contentLocale, isTranslated }: ArticleHeaderProps) {
  const copy = ARTICLENAMA_COPY[locale];
  const { category, author } = article;
  const CategoryIcon = getCategoryIcon(category.icon);
  const minutes = pickLocale(article.readingMinutes, contentLocale);

  // Cover sinks and scales slightly as the reader scrolls past it.
  const coverRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: coverRef, offset: ['start end', 'end start'] });
  const coverY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const coverScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.08]);

  return (
    <>
      {/* Header and cover sit in the article's main column (see ArticleView),
          so every component shares one left and right edge. */}
      <header className="an-reader__header">
        <motion.div className="an-reader__topbar" variants={rise} initial="hidden" animate="show" custom={0}>
          <Link href="/articlenama" className="an-back">
            <ArrowLeft size={16} aria-hidden="true" />
            {copy.backToArticlenama}
          </Link>
          <LanguageSwitch />
        </motion.div>

        <motion.div className="an-reader__badges" variants={rise} initial="hidden" animate="show" custom={1}>
          <Link href={`/articlenama?topic=${category.id}`} className="an-cat-chip">
            <span className="an-cat-chip__icon" aria-hidden="true">
              <CategoryIcon size={14} />
            </span>
            {pickLocale(category.label, locale)}
          </Link>
          <span className="an-format-chip">{copy.format[article.format]}</span>
        </motion.div>

        <motion.h1 className="an-reader__title" variants={rise} initial="hidden" animate="show" custom={2}>
          {content.title}
        </motion.h1>
        <motion.p className="an-reader__dek" variants={rise} initial="hidden" animate="show" custom={3}>
          {content.dek}
        </motion.p>

        <motion.div className="an-reader__meta" variants={rise} initial="hidden" animate="show" custom={4}>
          <Avatar name={author.name} size="md" tone={author.tone} />
          <div>
            <div className="an-reader__author">{author.name}</div>
            <div className="an-reader__byline">
              {pickLocale(author.role, locale)}
              <span aria-hidden="true"> · </span>
              <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt, locale)}</time>
            </div>
          </div>
        </motion.div>

        {!isTranslated && (
          <motion.p
            className="an-reader__notice"
            role="status"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Languages size={16} aria-hidden="true" />
            {copy.urduComingSoon}
          </motion.p>
        )}
      </header>

      <motion.div
        ref={coverRef}
        className="an-reader__cover"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 80, damping: 18 }}
      >
        <motion.div
          className="an-reader__cover-inner"
          style={reduceMotion ? undefined : { y: coverY, scale: coverScale }}
        >
          <ArticleCover
            cover={article.cover}
            category={category}
            sizes="(min-width: 768px) 720px, 100vw"
            priority
          />
        </motion.div>
        <motion.span
          className="an-reader__sticker"
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: -4 }}
          transition={{ delay: 0.7, type: 'spring', stiffness: 260, damping: 14 }}
        >
          <Clock size={16} aria-hidden="true" />
          <span className="tabular">{copy.minRead(minutes)}</span>
        </motion.span>
      </motion.div>
    </>
  );
}
