import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId, studioBasePath } from '@/sanity/env';

// Read-only client for the site. Published content comes from Sanity's
// CDN; draft content (live preview) is fetched with the server token by
// defineLive. `studioUrl` powers click-to-edit links in draft mode.
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
  stega: { studioUrl: studioBasePath },
});
