import 'server-only';
import { defineLive } from 'next-sanity/live';
import { client } from './client';

// Sanity Live: `sanityFetch` caches query results with content tags, and
// <SanityLive /> listens for changes and refreshes exactly what changed —
// published edits reach the site within seconds, drafts update live in
// the Studio's preview.
//
// The token is a Viewer (read-only) token. It's handed to the browser
// only during draft mode, i.e. to editors previewing from the Studio.
const token = process.env.SANITY_API_READ_TOKEN;
if (!token) {
  throw new Error('Missing SANITY_API_READ_TOKEN — add a Viewer token to .env.local.');
}

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token,
  browserToken: token,
});
