import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // /studio is the editors' CMS dashboard — never worth crawling.
    rules: { userAgent: '*', allow: '/', disallow: '/studio' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
