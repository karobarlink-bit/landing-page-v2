// Turns on Next.js draft mode for the Studio's Presentation tool, after
// Sanity verifies the request came from a logged-in editor. While on,
// Articlenama renders drafts with click-to-edit overlays.

import { defineEnableDraftMode } from 'next-sanity/draft-mode';
import { client } from '@/sanity/lib/client';

export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token: process.env.SANITY_API_READ_TOKEN }),
});
