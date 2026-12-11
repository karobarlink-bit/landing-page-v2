'use client';

import { motion } from 'motion/react';
import { BookOpen, Languages, Shapes } from 'lucide-react';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import type { ArticleSummary, Category, CategoryId, Locale } from '@/lib/articles/types';
import { EASE_OUT } from '../MotionProvider';
import LanguageSwitch from '../LanguageSwitch';
import StickerCloud from './StickerCloud';

interface IndexHeroProps {
  locale: Locale;
  articleCount: number;
  categories: Category[];
  latest: ArticleSummary | null;
  onSelectTopic: (id: CategoryId) => void;
}

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 + i * 0.08, duration: 0.6, ease: EASE_OUT },
  }),
};

export default function IndexHero({ locale, articleCount, categories, latest, onSelectTopic }: IndexHeroProps) {
  const copy = ARTICLENAMA_COPY[locale].index;

  return (
    <section className="an-hero">
      <div className="container-wide an-hero__grid">
        <div className="an-hero__copy">
          <motion.span className="prelaunch-pill" variants={rise} initial="hidden" animate="show" custom={0}>
            <span className="prelaunch-dot" aria-hidden="true" />
            {copy.overline}
          </motion.span>

          <h1 className="an-hero__title">
            <motion.span className="an-hero__line" variants={rise} initial="hidden" animate="show" custom={1}>
              {copy.titleTop}
            </motion.span>
            <motion.span className="an-hero__line an-hero__highlight" variants={rise} initial="hidden" animate="show" custom={2}>
              {copy.titleHighlight}
              {/* Hand-drawn underline that draws itself in */}
              <svg className="an-hero__swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                <motion.path
                  d="M4 16 C 60 4, 120 4, 170 12 S 260 22, 296 8"
                  fill="none"
                  stroke="url(#an-swoosh)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.7, duration: 0.9, ease: EASE_OUT }}
                />
                <defs>
                  <linearGradient id="an-swoosh" x1="0" x2="1">
                    <stop offset="0" stopColor="var(--kb-yellow)" />
                    <stop offset="1" stopColor="var(--kb-blue)" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.span>
          </h1>

          <motion.p className="an-hero__subhead" variants={rise} initial="hidden" animate="show" custom={3}>
            {copy.subhead}
          </motion.p>

          <motion.div className="an-hero__meta" variants={rise} initial="hidden" animate="show" custom={4}>
            <span className="an-hero__chip">
              <BookOpen size={15} aria-hidden="true" />
              {copy.articleCount(articleCount)}
            </span>
            <span className="an-hero__chip">
              <Shapes size={15} aria-hidden="true" />
              {copy.topicCount(categories.length)}
            </span>
            <span className="an-hero__chip">
              <Languages size={15} aria-hidden="true" />
              {copy.languages}
            </span>
          </motion.div>

          <motion.div variants={rise} initial="hidden" animate="show" custom={5}>
            <LanguageSwitch />
          </motion.div>
        </div>

        <StickerCloud
          categories={categories}
          latest={latest}
          locale={locale}
          onSelectTopic={onSelectTopic}
        />
      </div>
    </section>
  );
}
