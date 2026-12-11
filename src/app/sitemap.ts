import type { MetadataRoute } from 'next';
import { getArticleSummaries } from '@/lib/articles';
import { getExperts } from '@/lib/experts';
import { SITE_URL } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, experts] = await Promise.all([getArticleSummaries(), getExperts()]);
  const newest = articles[0]?.publishedAt;

  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/setup`, changeFrequency: 'monthly', priority: 0.9 },
    {
      url: `${SITE_URL}/articlenama`,
      ...(newest ? { lastModified: newest } : {}),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...articles.map((article) => ({
      url: `${SITE_URL}/articlenama/${article.slug}`,
      lastModified: article.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: article.featured ? 0.7 : 0.6,
    })),
    // Listed once there are published profiles to find.
    ...(experts.length
      ? [{ url: `${SITE_URL}/experts`, changeFrequency: 'weekly' as const, priority: 0.8 }]
      : []),
    ...experts.map((expert) => ({
      url: `${SITE_URL}/experts/${expert.slug}`,
      changeFrequency: 'monthly' as const,
      priority: expert.isCore ? 0.7 : 0.6,
    })),
    { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
