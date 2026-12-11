import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleView from '@/components/articlenama/reader/ArticleView';
import {
  getAdjacentArticles,
  getArticleBySlug,
  getArticleSlugs,
  getRelatedArticles,
} from '@/lib/articles';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Known slugs are pre-rendered at build time. Unknown slugs still reach
// the page (so articles added in the backend later work without a
// rebuild) and fall through to notFound() → ./not-found.tsx.
export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};

  const { title, dek } = article.content.en;

  // Images come from ./opengraph-image.tsx (generated for every article).
  return {
    title: `${title} | Articlenama`,
    description: dek,
    authors: [{ name: article.author.name }],
    openGraph: {
      title,
      description: dek,
      type: 'article',
      locale: 'en_PK',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author.name],
      tags: article.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: dek,
    },
    alternates: { canonical: `/articlenama/${slug}` },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const [related, { newer, older }] = await Promise.all([
    getRelatedArticles(slug),
    getAdjacentArticles(slug),
  ]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.content.en.title,
    description: article.content.en.dek,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { '@type': 'Person', name: article.author.name },
    publisher: { '@type': 'Organization', name: 'KarobarLink' },
    ...(article.cover ? { image: article.cover.src } : {}),
    keywords: article.tags.join(', '),
    inLanguage: article.content.ur ? ['en', 'ur-Latn'] : 'en',
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so article text can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ArticleView article={article} related={related} newer={newer} older={older} />
    </>
  );
}
