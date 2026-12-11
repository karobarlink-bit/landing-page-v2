'use client';

import { useCallback, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { pickLocale } from '@/lib/articles/locale';
import type { ArticleSummary, Category, CategoryId } from '@/lib/articles/types';
import IndexHero from './IndexHero';
import FeaturedStory from './FeaturedStory';
import FilterBar from './FilterBar';
import BentoGrid from './BentoGrid';
import VideoRail from './VideoRail';
import TopicTiles from './TopicTiles';
import UpdatesCta from './UpdatesCta';
import { useArticleFilter } from './useArticleFilter';
import type { TopicFilter } from './useArticleFilter';

interface ArticlenamaIndexProps {
  /** Newest first */
  articles: ArticleSummary[];
  featured: ArticleSummary | null;
  categories: Category[];
}

export default function ArticlenamaIndex({ articles, featured, categories }: ArticlenamaIndexProps) {
  const { language } = useLanguage();
  const copy = ARTICLENAMA_COPY[language];
  const latestRef = useRef<HTMLElement>(null);

  const topicIds = useMemo(() => categories.map((c) => c.id), [categories]);
  const filter = useArticleFilter(articles, topicIds);

  // The featured story has its own slot, so leave it out of the
  // unfiltered grid — but include it once the reader filters.
  const gridArticles = filter.isFiltering
    ? filter.results
    : articles.filter((a) => a.slug !== featured?.slug);

  const videos = useMemo(() => articles.filter((a) => a.hasVideo), [articles]);
  const latest = articles.find((a) => a.slug !== featured?.slug) ?? null;
  const activeCategory = categories.find((c) => c.id === filter.topic);

  const scrollToLatest = useCallback(() => {
    latestRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Stickers and topic tiles filter the grid and bring it into view.
  const selectTopic = useCallback((id: CategoryId) => {
    filter.setTopic(id);
    scrollToLatest();
  }, [filter, scrollToLatest]);

  const changeTopic = useCallback((topic: TopicFilter) => {
    filter.setTopic(topic);
  }, [filter]);

  const headingTitle = filter.query.trim()
    ? copy.index.resultsFor(filter.query.trim())
    : activeCategory
      ? pickLocale(activeCategory.label, language)
      : copy.index.latestTitle;
  const headingText = !filter.query.trim() && activeCategory
    ? pickLocale(activeCategory.description, language)
    : undefined;

  return (
    <div className="an-index">
      <IndexHero
        locale={language}
        articleCount={articles.length}
        categories={categories}
        latest={latest}
        onSelectTopic={selectTopic}
      />

      {featured && <FeaturedStory article={featured} locale={language} />}

      <section ref={latestRef} className="an-latest" aria-label={copy.index.latestTitle}>
        <FilterBar
          locale={language}
          categories={categories}
          topic={filter.topic}
          query={filter.query}
          counts={filter.counts}
          onTopicChange={changeTopic}
          onQueryChange={filter.setQuery}
        />

        <div className="container-wide">
          <div className="an-latest__head">
            <div className="section-overline">{copy.index.latestOverline}</div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={headingTitle}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="an-latest__title">
                  {headingTitle}
                  <span className="an-latest__count tabular">{gridArticles.length}</span>
                </h2>
                {headingText && <p className="an-latest__text">{headingText}</p>}
              </motion.div>
            </AnimatePresence>
          </div>

          <BentoGrid
            articles={gridArticles}
            locale={language}
            showTip={!filter.isFiltering}
            onReset={filter.reset}
          />
        </div>
      </section>

      {videos.length > 0 && <VideoRail articles={videos} locale={language} />}

      <TopicTiles
        categories={categories}
        counts={filter.counts}
        locale={language}
        onSelectTopic={selectTopic}
      />

      <UpdatesCta locale={language} />
    </div>
  );
}
