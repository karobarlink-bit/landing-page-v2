import { notFound } from 'next/navigation';
import { getArticleBySlug, getArticleSlugs } from '@/lib/articles';
import { getCategoryIcon } from '@/components/articlenama/icons';
import { OG_SIZE, ogImageSrc, renderOgCard } from '../_og/renderOgImage';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Articlenama by KarobarLink';

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function ArticleOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const { title } = article.content.en;
  return renderOgCard({
    kicker: article.category.label.en,
    title,
    footer: `${article.author.name} · ${article.readingMinutes.en} min read`,
    gradient: article.category.gradient,
    imageSrc: article.cover ? ogImageSrc(article.cover) : undefined,
    Icon: getCategoryIcon(article.category.icon),
  });
}
