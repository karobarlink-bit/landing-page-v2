// ── Articlenama — Content Model ───────────────────────────────
// These types are the contract between the UI and wherever articles
// come from. Content is managed in Sanity; src/sanity/adapters converts
// Sanity documents into exactly these shapes, so components never see
// CMS-specific data.

import type { AvatarTone, Language } from '@/lib/types';

/** Same as the site-wide Language — 'ur' is Roman Urdu. */
export type Locale = Language;

/** A string per locale. Roman Urdu falls back to English when missing. */
export type Localized<T = string> = { en: T; ur?: T };

// ── Taxonomy ──────────────────────────────────────────────────
/** A topic's URL key, e.g. "workers" (editors create topics in the CMS). */
export type CategoryId = string;

export interface Category {
  id: CategoryId;
  label: Localized;
  description: Localized;
  /** lucide-react icon name, resolved through an icon map in the UI */
  icon: string;
  gradient: { from: string; to: string };
}

export interface Author {
  id: string;
  name: string;
  role: Localized;
  bio: Localized;
  tone: AvatarTone;
}

// ── Media ─────────────────────────────────────────────────────
export interface MediaImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: { name: string; href?: string };
  /** Focal point (0–1) chosen by the editor; keeps the subject in frame when cropped */
  hotspot?: { x: number; y: number };
  /** Tiny blurred placeholder (data URL) shown while the image loads */
  lqip?: string;
}

export type VideoSource =
  | { kind: 'youtube'; id: string }
  | { kind: 'file'; src: string; poster?: string };

// ── Body blocks ───────────────────────────────────────────────
/** One run of formatted text inside a paragraph. */
export interface InlineSpan {
  text: string;
  bold?: boolean;
  italic?: boolean;
  /** Link target — relative (/articlenama/…) or absolute */
  href?: string;
}

/** A paragraph's worth of formatted text (bold, italic, links). */
export type InlineText = InlineSpan[];

export type CalloutTone = 'tip' | 'warning' | 'money';
export type ListStyle = 'bullet' | 'number' | 'check';
export type CtaAudience = 'worker' | 'client' | 'business';

export interface StatItem {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export type ArticleBlock =
  | { type: 'paragraph'; text: InlineText; lead?: boolean }
  /** h2 — `id` becomes the anchor and a table-of-contents entry */
  | { type: 'heading'; id: string; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'image'; image: MediaImage; caption?: string; layout?: 'inset' | 'wide' | 'full' }
  | { type: 'gallery'; images: MediaImage[]; caption?: string }
  | { type: 'video'; source: VideoSource; title: string; caption?: string; duration?: string }
  | { type: 'quote'; text: string; attribution?: string; role?: string }
  | { type: 'callout'; tone: CalloutTone; title?: string; text: InlineText }
  | { type: 'stats'; items: StatItem[]; note?: string }
  | { type: 'list'; style: ListStyle; items: InlineText[] }
  | { type: 'takeaways'; items: InlineText[] }
  | { type: 'table'; caption?: string; columns: string[]; rows: string[][] }
  | { type: 'cta'; audience: CtaAudience; title: string; text: string; label: string }
  | { type: 'divider' };

// ── Articles ──────────────────────────────────────────────────
export type ArticleFormat = 'article' | 'guide' | 'story' | 'video';

/** Everything that differs between languages. */
export interface ArticleContent {
  title: string;
  dek: string;
  blocks: ArticleBlock[];
}

// ── Shapes the data layer hands to the UI ─────────────────────
/** Lightweight card data — no body blocks, so lists stay small. */
export interface ArticleSummary {
  slug: string;
  category: Category;
  author: Author;
  format: ArticleFormat;
  publishedAt: string;
  tags: string[];
  featured: boolean;
  cover?: MediaImage;
  title: Localized;
  dek: Localized;
  readingMinutes: Localized<number>;
  hasVideo: boolean;
  /** Thumbnail of the first YouTube block, for video listings */
  videoPoster?: MediaImage;
}

/** An article as delivered by the content source, with topic and author resolved. */
export interface SourceArticle {
  slug: string;
  category: Category;
  author: Author;
  format: ArticleFormat;
  /** ISO date, e.g. "2026-09-14" */
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  /** Optional — the UI renders a branded gradient cover when absent. */
  cover?: MediaImage;
  content: Localized<ArticleContent>;
}

/** Everything the data layer needs from a content backend. */
export interface ContentSource {
  /** Newest first */
  articles: SourceArticle[];
  /** In display order */
  categories: Category[];
  /** Picked in the CMS; null means "feature the newest" */
  featuredSlug: string | null;
}

export interface ResolvedArticle extends SourceArticle {
  readingMinutes: Localized<number>;
}
