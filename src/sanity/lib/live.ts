import 'server-only';
import { defineLive } from 'next-sanity/live';
import { client } from './client';
import { sanityConfigured } from '@/sanity/env';

// Sanity Live: `sanityFetch` caches query results with content tags, and
// <SanityLive /> listens for changes and refreshes exactly what changed —
// published edits reach the site within seconds, drafts update live in
// the Studio's preview.
//
// The token is a Viewer (read-only) token. It's handed to the browser
// only during draft mode, i.e. to editors previewing from the Studio.
const token = process.env.SANITY_API_READ_TOKEN;

const live = sanityConfigured && token
  ? defineLive({ client, serverToken: token, browserToken: token })
  : null;

if (!live && process.env.NODE_ENV === 'production') {
  console.warn('Sanity is not configured (NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, SANITY_API_READ_TOKEN): Articlenama and Experts will render empty.');
}

type SanityFetch = NonNullable<typeof live>['sanityFetch'];

/** Offline stand-in: every query resolves to no data. Callers treat null as empty. */
const offlineFetch = (async () => ({ data: null, sourceMap: null, tags: [] })) as unknown as SanityFetch;

export const sanityFetch: SanityFetch = live ? live.sanityFetch : offlineFetch;
export const SanityLive = live ? live.SanityLive : () => null;
