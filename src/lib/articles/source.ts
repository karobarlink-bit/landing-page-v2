// Where Articlenama content comes from: Sanity. The data layer
// (./index.ts) only ever calls loadContentSource(), so this is the single
// switch between backends.

import 'server-only';
import type { ContentSource } from './types';
import { fetchOptions } from '@/sanity/lib/fetchOptions';
import { sanityFetch } from '@/sanity/lib/live';
import { ARTICLES_QUERY, CATEGORIES_QUERY, SETTINGS_QUERY } from '@/sanity/lib/queries';
import { toContentSource } from '@/sanity/adapters/toContentSource';
import type { ARTICLES_QUERY_RESULT, CATEGORIES_QUERY_RESULT, SETTINGS_QUERY_RESULT } from '@/sanity/sanity.types';

export async function loadContentSource(): Promise<ContentSource> {
  const options = await fetchOptions();
  const [articles, categories, settings] = await Promise.all([
    sanityFetch({ query: ARTICLES_QUERY, ...options }),
    sanityFetch({ query: CATEGORIES_QUERY, ...options }),
    sanityFetch({ query: SETTINGS_QUERY, ...options }),
  ]);
  // In draft mode the data carries stega markers (typed as StegaString);
  // the adapter is built to receive them and strips them where needed.
  return toContentSource(
    ((articles.data as ARTICLES_QUERY_RESULT | null) ?? []),
    ((categories.data as CATEGORIES_QUERY_RESULT | null) ?? []),
    (settings.data as SETTINGS_QUERY_RESULT | null) ?? null,
  );
}
