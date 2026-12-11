'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { pickLocale } from '@/lib/articles/locale';
import type { ArticleSummary, Locale } from '@/lib/articles/types';
import ArticleCover from '../ArticleCover';
import SectionHeading from './SectionHeading';

export default function VideoRail({ articles, locale }: { articles: ArticleSummary[]; locale: Locale }) {
  const copy = ARTICLENAMA_COPY[locale];
  const trackRef = useRef<HTMLDivElement>(null);

  function scroll(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
  }

  return (
    <section className="an-watch" aria-label={copy.index.watchTitle}>
      <div className="container-wide">
        <SectionHeading overline={copy.index.watchOverline} title={copy.index.watchTitle} text={copy.index.watchText} inverted>
          <button type="button" className="an-round-btn" onClick={() => scroll(-1)} aria-label={copy.index.scrollPrev}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" className="an-round-btn" onClick={() => scroll(1)} aria-label={copy.index.scrollNext}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </SectionHeading>

        <div ref={trackRef} className="an-watch__track">
          {articles.map((article, i) => (
            <motion.div
              key={article.slug}
              className="an-watch__item"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 120, damping: 18 }}
            >
              <Link href={`/articlenama/${article.slug}`} className="an-watch__card">
                <div className="an-watch__media">
                  <ArticleCover
                    cover={article.videoPoster ?? article.cover}
                    category={article.category}
                    sizes="(min-width: 1024px) 420px, 80vw"
                  />
                  <span className="an-watch__shade" />
                  <span className="an-watch__play" aria-hidden="true">
                    <Play size={22} fill="currentColor" />
                  </span>
                </div>
                <span className="an-watch__kicker">{pickLocale(article.category.label, locale)}</span>
                <span className="an-watch__title">{pickLocale(article.title, locale)}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
