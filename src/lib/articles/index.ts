// ── Articlenama — Data Layer ──────────────────────────────────
// The only module pages and components should import article data
// from. It reads a ContentSource (see ./source) and derives everything
// the UI needs — summaries, reading time, related and adjacent
// articles — so swapping the backend never touches a component.

import { cache } from 'react';
import type {
  ArticleBlock,
  ArticleContent,
  ArticleSummary,
  Category,
  ContentSource,
  Localized,
  MediaImage,
  ResolvedArticle,
  SourceArticle,
} from './types';
import { inlineToPlainText, stripInvisible } from './inline';
import { youtubeThumbnail } from './youtube';
import { loadContentSource } from './source';

const WORDS_PER_MINUTE = 200;
/** Extra reading time credited for media, in minutes */
const IMAGE_MINUTES = 0.2;
const VIDEO_MINUTES = 1;

/** One fetch per request, however many data functions a page calls. */
const getSource: () => Promise<ContentSource> = cache(loadContentSource);

// ── Helpers ───────────────────────────────────────────────────
function countWords(text: string): number {
  return stripInvisible(text).trim().split(/\s+/).filter(Boolean).length;
}

function blockWords(block: ArticleBlock): number {
  switch (block.type) {
    case 'paragraph':
      return countWords(inlineToPlainText(block.text));
    case 'heading':
    case 'subheading':
      return countWords(block.text);
    case 'callout':
      return countWords(inlineToPlainText(block.text)) + (block.title ? countWords(block.title) : 0);
    case 'quote':
      return countWords(block.text);
    case 'list':
    case 'takeaways':
      return block.items.reduce((sum, item) => sum + countWords(inlineToPlainText(item)), 0);
    case 'table':
      return block.rows.flat().reduce((sum, cell) => sum + countWords(cell), 0);
    case 'cta':
      return countWords(block.title) + countWords(block.text);
    case 'stats':
      return block.items.reduce((sum, item) => sum + countWords(item.label), 0);
    default:
      return 0;
  }
}

function readingMinutes(content: ArticleContent): number {
  let words = countWords(content.title) + countWords(content.dek);
  let mediaMinutes = 0;

  for (const block of content.blocks) {
    words += blockWords(block);
    if (block.type === 'image') mediaMinutes += IMAGE_MINUTES;
    if (block.type === 'gallery') mediaMinutes += IMAGE_MINUTES * block.images.length;
    if (block.type === 'video') mediaMinutes += VIDEO_MINUTES;
  }

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE + mediaMinutes));
}

function localizedMinutes(article: SourceArticle): Localized<number> {
  const { en, ur } = article.content;
  return { en: readingMinutes(en), ...(ur ? { ur: readingMinutes(ur) } : {}) };
}

function firstVideoPoster(article: SourceArticle): MediaImage | undefined {
  for (const block of article.content.en.blocks) {
    if (block.type === 'video' && block.source.kind === 'youtube') {
      return youtubeThumbnail(block.source.id, block.title);
    }
  }
  return undefined;
}

function toSummary(article: SourceArticle, featuredSlug: string | null): ArticleSummary {
  const { en, ur } = article.content;
  const videoPoster = firstVideoPoster(article);
  return {
    slug: article.slug,
    category: article.category,
    author: article.author,
    format: article.format,
    publishedAt: article.publishedAt,
    tags: article.tags,
    featured: article.slug === featuredSlug,
    cover: article.cover,
    title: { en: en.title, ...(ur ? { ur: ur.title } : {}) },
    dek: { en: en.dek, ...(ur ? { ur: ur.dek } : {}) },
    readingMinutes: localizedMinutes(article),
    hasVideo: article.format === 'video' || en.blocks.some((b) => b.type === 'video'),
    ...(videoPoster ? { videoPoster } : {}),
  };
}

function toResolved(article: SourceArticle): ResolvedArticle {
  return { ...article, readingMinutes: localizedMinutes(article) };
}

// ── Public API ────────────────────────────────────────────────
export async function getArticleSummaries(): Promise<ArticleSummary[]> {
  const { articles, featuredSlug } = await getSource();
  return articles.map((article) => toSummary(article, featuredSlug));
}

export async function getArticleSlugs(): Promise<string[]> {
  const { articles } = await getSource();
  return articles.map((article) => article.slug);
}

export async function getArticleBySlug(slug: string): Promise<ResolvedArticle | null> {
  const { articles } = await getSource();
  const article = articles.find((a) => a.slug === slug);
  return article ? toResolved(article) : null;
}

/** The article picked in the CMS, or the newest one if none is picked. */
export async function getFeaturedArticle(): Promise<ArticleSummary | null> {
  const { articles, featuredSlug } = await getSource();
  const featured = articles.find((a) => a.slug === featuredSlug) ?? articles[0];
  return featured ? toSummary(featured, featuredSlug) : null;
}

/** Same category first, then shared tags, then newest. */
export async function getRelatedArticles(slug: string, limit = 3): Promise<ArticleSummary[]> {
  const { articles, featuredSlug } = await getSource();
  const current = articles.find((a) => a.slug === slug);
  if (!current) return [];

  const score = (article: SourceArticle) =>
    (article.category.id === current.category.id ? 10 : 0) +
    article.tags.filter((tag) => current.tags.includes(tag)).length;

  return articles
    .filter((a) => a.slug !== slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
    .map((a) => toSummary(a, featuredSlug));
}

/** Newer and older neighbours in publication order. */
export async function getAdjacentArticles(
  slug: string,
): Promise<{ newer: ArticleSummary | null; older: ArticleSummary | null }> {
  const { articles, featuredSlug } = await getSource();
  const index = articles.findIndex((a) => a.slug === slug);
  if (index === -1) return { newer: null, older: null };

  return {
    newer: index > 0 ? toSummary(articles[index - 1], featuredSlug) : null,
    older: index < articles.length - 1 ? toSummary(articles[index + 1], featuredSlug) : null,
  };
}

export async function getCategories(): Promise<Category[]> {
  const { categories } = await getSource();
  return categories;
}
