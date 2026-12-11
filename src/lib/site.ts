// Public origin of this landing site (the product app lives on its own
// subdomain — see appRoutes.ts). Used for absolute URLs in metadata,
// the sitemap and robots.txt.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://karobarlink.com').replace(/\/$/, '');
