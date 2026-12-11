import type { Metadata } from 'next';
import ArticlenamaIndex from '@/components/articlenama/index/ArticlenamaIndex';
import { getArticleSummaries, getCategories, getFeaturedArticle } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Articlenama — Stories, guides and insights | KarobarLink',
  description:
    "Guides for homeowners, growth stories from skilled workers, and insights from Pakistan's service economy — from the KarobarLink team.",
  openGraph: {
    title: 'Articlenama by KarobarLink',
    description: "Stories, guides and insights from Pakistan's service economy.",
    type: 'website',
    locale: 'en_PK',
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/articlenama' },
};

export default async function ArticlenamaPage() {
  const [articles, featured, categories] = await Promise.all([
    getArticleSummaries(),
    getFeaturedArticle(),
    getCategories(),
  ]);

  return <ArticlenamaIndex articles={articles} featured={featured} categories={categories} />;
}
