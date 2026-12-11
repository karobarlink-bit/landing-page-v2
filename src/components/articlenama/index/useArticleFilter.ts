'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ArticleSummary, CategoryId } from '@/lib/articles/types';

export type TopicFilter = CategoryId | 'all';

const TOPIC_PARAM = 'topic';
const QUERY_PARAM = 'q';

function normalize(text: string): string {
  return text.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');
}

/** Everything a reader might type, in both languages. */
function searchText(article: ArticleSummary): string {
  const { title, dek, category, tags } = article;
  return normalize(
    [title.en, title.ur, dek.en, dek.ur, category.label.en, category.label.ur, ...tags]
      .filter(Boolean)
      .join(' '),
  );
}

/**
 * Topic + search state for the Articlenama index. Kept in the URL
 * (?topic=workers&q=solar) so filtered views can be shared, without
 * useSearchParams — that would force a Suspense boundary on a page
 * that is otherwise fully static.
 */
export function useArticleFilter(articles: ArticleSummary[], topics: CategoryId[]) {
  const [topic, setTopicState] = useState<TopicFilter>('all');
  const [query, setQueryState] = useState('');

  // Restore from the URL once on load.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlTopic = params.get(TOPIC_PARAM);
    if (urlTopic && (topics as string[]).includes(urlTopic)) setTopicState(urlTopic as CategoryId);
    const urlQuery = params.get(QUERY_PARAM);
    if (urlQuery) setQueryState(urlQuery);
  }, [topics]);

  const syncUrl = useCallback((nextTopic: TopicFilter, nextQuery: string) => {
    const url = new URL(window.location.href);
    if (nextTopic === 'all') url.searchParams.delete(TOPIC_PARAM);
    else url.searchParams.set(TOPIC_PARAM, nextTopic);
    if (nextQuery.trim()) url.searchParams.set(QUERY_PARAM, nextQuery.trim());
    else url.searchParams.delete(QUERY_PARAM);
    window.history.replaceState(window.history.state, '', url);
  }, []);

  const setTopic = useCallback((next: TopicFilter) => {
    setTopicState(next);
    syncUrl(next, query);
  }, [query, syncUrl]);

  const setQuery = useCallback((next: string) => {
    setQueryState(next);
    syncUrl(topic, next);
  }, [topic, syncUrl]);

  const reset = useCallback(() => {
    setTopicState('all');
    setQueryState('');
    syncUrl('all', '');
  }, [syncUrl]);

  const index = useMemo(
    () => articles.map((article) => ({ article, text: searchText(article) })),
    [articles],
  );

  const results = useMemo(() => {
    const tokens = normalize(query).split(/\s+/).filter(Boolean);
    return index
      .filter(({ article }) => topic === 'all' || article.category.id === topic)
      .filter(({ text }) => tokens.every((token) => text.includes(token)))
      .map(({ article }) => article);
  }, [index, topic, query]);

  const counts = useMemo(() => {
    const byTopic: Record<string, number> = { all: articles.length };
    for (const article of articles) {
      byTopic[article.category.id] = (byTopic[article.category.id] ?? 0) + 1;
    }
    return byTopic;
  }, [articles]);

  return {
    topic,
    query,
    setTopic,
    setQuery,
    reset,
    results,
    counts,
    isFiltering: topic !== 'all' || query.trim() !== '',
  };
}
