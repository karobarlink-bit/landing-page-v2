// Sanity → Articlenama content model. The only place that knows what
// Sanity documents look like; everything downstream sees the shapes in
// src/lib/articles/types.ts, so no component changes when content moves.
//
// Stega (invisible click-to-edit markers in draft mode) stays in text
// readers see, and is stripped from every value the code *uses*: ids,
// enums, URLs, dates, colours, icon names.

import { stegaClean } from 'next-sanity';
import { gradientFor } from '@/lib/articles/presets';
import { youtubeIdFromUrl } from '@/lib/articles/youtube';
import type {
  ArticleBlock,
  ArticleContent,
  ArticleFormat,
  Author,
  Category,
  ContentSource,
  InlineSpan,
  ListStyle,
  Localized,
  MediaImage,
  SourceArticle,
} from '@/lib/articles/types';
import type { AvatarTone } from '@/lib/types';
import type {
  ARTICLES_QUERY_RESULT,
  CATEGORIES_QUERY_RESULT,
  SETTINGS_QUERY_RESULT,
} from '../sanity.types';

type SanityArticle = ARTICLES_QUERY_RESULT[number];
type SanityContent = NonNullable<SanityArticle['en']>;
type SanityBodyItem = NonNullable<SanityContent['body']>[number];
type SanityTextBlock = Extract<SanityBodyItem, { _type: 'block' }>;
type SanityImage = NonNullable<SanityArticle['cover']>;
type SanityCategory = NonNullable<SanityArticle['category']>;
type SanityAuthor = NonNullable<SanityArticle['author']>;
type SanityLocale = { en?: string | null; ur?: string | null } | null | undefined;

const FORMATS: ArticleFormat[] = ['article', 'guide', 'story', 'video'];
const TONES: AvatarTone[] = ['blue', 'gold', 'green', 'navy'];

/** Strip stega; keeps undefined/null as undefined. */
function clean<T>(value: T | null | undefined): T | undefined {
  // stegaClean returns the same value minus markers; its branded type
  // just doesn't flow through a generic, hence the cast.
  return value === null || value === undefined ? undefined : (stegaClean(value) as T);
}

function hasText(value: string | null | undefined): value is string {
  return Boolean(value && stegaClean(value).trim());
}

function localized(value: SanityLocale): Localized | null {
  if (!value || !hasText(value.en)) return null;
  return hasText(value.ur) ? { en: value.en, ur: value.ur } : { en: value.en };
}

// ── Taxonomy ──────────────────────────────────────────────────
function toCategory(raw: SanityCategory | CATEGORIES_QUERY_RESULT[number] | null): Category | null {
  if (!raw) return null;
  const id = clean(raw.id);
  const label = localized(raw.label);
  if (!id || !label) return null;
  return {
    id,
    label,
    description: localized(raw.description) ?? { en: '' },
    icon: clean(raw.icon) ?? 'Sparkles',
    gradient: gradientFor(clean(raw.gradient)),
  };
}

function toAuthor(raw: SanityAuthor | null): Author | null {
  if (!raw || !hasText(raw.name)) return null;
  const tone = clean(raw.tone);
  return {
    id: raw.id,
    // Cleaned: the avatar derives initials by splitting the name into words,
    // which stega markers break (and authors are edited in their own docs).
    name: clean(raw.name) as string,
    role: localized(raw.role) ?? { en: '' },
    bio: localized(raw.bio) ?? { en: '' },
    tone: tone && TONES.includes(tone) ? tone : 'blue',
  };
}

// ── Media ─────────────────────────────────────────────────────
/** Applies the editor's crop (Sanity stores it as fractions per side). */
function toMediaImage(raw: SanityImage | null | undefined): MediaImage | undefined {
  const url = clean(raw?.asset?.url);
  const width = raw?.asset?.width;
  const height = raw?.asset?.height;
  if (!raw || !url || !width || !height) return undefined;

  let src = url;
  let w = width;
  let h = height;
  const crop = raw.crop;
  if (crop && (crop.left || crop.right || crop.top || crop.bottom)) {
    const left = Math.round((crop.left ?? 0) * width);
    const top = Math.round((crop.top ?? 0) * height);
    w = Math.round(width * (1 - (crop.left ?? 0) - (crop.right ?? 0)));
    h = Math.round(height * (1 - (crop.top ?? 0) - (crop.bottom ?? 0)));
    src = `${url}?rect=${left},${top},${w},${h}`;
  }

  const creditName = raw.credit?.name;
  const hotspot = raw.hotspot;
  return {
    src,
    alt: raw.alt ?? '',
    width: w,
    height: h,
    ...(hasText(creditName) ? { credit: { name: creditName, ...(raw.credit?.href ? { href: clean(raw.credit.href) } : {}) } } : {}),
    // Only meaningful when the editor moved it off-centre.
    ...(hotspot && (hotspot.x !== 0.5 || hotspot.y !== 0.5) && hotspot.x !== undefined && hotspot.y !== undefined
      ? { hotspot: { x: hotspot.x, y: hotspot.y } }
      : {}),
    ...(raw.asset?.lqip ? { lqip: clean(raw.asset.lqip) } : {}),
  };
}

// ── Rich text ─────────────────────────────────────────────────
type SpanBlock = {
  children?: { text?: string; marks?: string[] }[];
  markDefs?: { _key: string; _type: string; href?: string }[];
};

function toInlineSpans(block: SpanBlock | undefined): InlineSpan[] {
  if (!block?.children) return [];
  const links = new Map((block.markDefs ?? []).filter((d) => d._type === 'link').map((d) => [d._key, clean(d.href)]));

  return block.children
    .filter((child) => child.text)
    .map((child) => {
      const marks = child.marks ?? [];
      const href = marks.map((m) => links.get(m)).find(Boolean);
      return {
        text: child.text as string,
        ...(marks.includes('strong') ? { bold: true } : {}),
        ...(marks.includes('em') ? { italic: true } : {}),
        ...(href ? { href } : {}),
      };
    });
}

function spansText(spans: InlineSpan[]): string {
  return spans.map((s) => s.text).join('');
}

function slugify(text: string): string {
  return (
    stegaClean(text)
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'section'
  );
}

const LIST_STYLES: ListStyle[] = ['bullet', 'number', 'check'];

function toBlocks(body: SanityContent['body']): ArticleBlock[] {
  const blocks: ArticleBlock[] = [];
  const usedIds = new Set<string>();
  const uniqueId = (text: string) => {
    const base = slugify(text);
    let id = base;
    for (let n = 2; usedIds.has(id); n++) id = `${base}-${n}`;
    usedIds.add(id);
    return id;
  };

  for (const item of body ?? []) {
    const block = toBlock(item, uniqueId);
    if (!block) continue;

    // Consecutive list items of the same style form one list.
    const previous = blocks[blocks.length - 1];
    if (block.type === 'list' && previous?.type === 'list' && previous.style === block.style) {
      previous.items.push(...block.items);
    } else {
      blocks.push(block);
    }
  }
  return blocks;
}

function toTextBlock(item: SanityTextBlock, uniqueId: (text: string) => string): ArticleBlock | null {
  const spans = toInlineSpans(item);
  const text = spansText(spans);
  if (!stegaClean(text).trim()) return null; // empty lines in the editor

  const listItem = clean(item.listItem);
  if (listItem && LIST_STYLES.includes(listItem)) {
    return { type: 'list', style: listItem, items: [spans] };
  }

  switch (clean(item.style)) {
    case 'h2':
      return { type: 'heading', id: uniqueId(text), text };
    case 'h3':
      return { type: 'subheading', text };
    case 'lead':
      return { type: 'paragraph', text: spans, lead: true };
    default:
      return { type: 'paragraph', text: spans };
  }
}

function toBlock(item: SanityBodyItem, uniqueId: (text: string) => string): ArticleBlock | null {
  switch (item._type) {
    case 'block':
      return toTextBlock(item, uniqueId);

    case 'bodyImage': {
      const image = toMediaImage(item.image);
      if (!image) return null;
      const layout = clean(item.layout);
      return {
        type: 'image',
        image,
        ...(hasText(item.caption) ? { caption: item.caption } : {}),
        ...(layout && layout !== 'inset' ? { layout } : {}),
      };
    }

    case 'gallery': {
      const images = (item.images ?? []).map(toMediaImage).filter((i): i is MediaImage => Boolean(i));
      if (images.length < 2) return null;
      return { type: 'gallery', images, ...(hasText(item.caption) ? { caption: item.caption } : {}) };
    }

    case 'video': {
      if (!hasText(item.title)) return null;
      const meta = {
        title: item.title,
        ...(hasText(item.caption) ? { caption: item.caption } : {}),
        ...(hasText(item.duration) ? { duration: clean(item.duration) } : {}),
      };
      if (clean(item.provider) === 'file') {
        const src = clean(item.fileUrl);
        if (!src) return null;
        const poster = clean(item.posterUrl);
        return { type: 'video', source: { kind: 'file', src, ...(poster ? { poster } : {}) }, ...meta };
      }
      const id = youtubeIdFromUrl(clean(item.youtubeUrl));
      return id ? { type: 'video', source: { kind: 'youtube', id }, ...meta } : null;
    }

    case 'quote':
      if (!hasText(item.text)) return null;
      return {
        type: 'quote',
        text: item.text,
        ...(hasText(item.attribution) ? { attribution: item.attribution } : {}),
        ...(hasText(item.role) ? { role: item.role } : {}),
      };

    case 'callout': {
      const spans = toInlineSpans(item.text?.[0]);
      if (!spans.length) return null;
      const tone = clean(item.tone);
      return {
        type: 'callout',
        tone: tone === 'warning' || tone === 'money' ? tone : 'tip',
        ...(hasText(item.title) ? { title: item.title } : {}),
        text: spans,
      };
    }

    case 'stats': {
      const items = (item.items ?? [])
        .filter((s) => typeof s.value === 'number' && hasText(s.label))
        .map((s) => ({
          value: s.value as number,
          ...(s.prefix ? { prefix: s.prefix } : {}),
          ...(s.suffix ? { suffix: s.suffix } : {}),
          label: s.label as string,
        }));
      if (!items.length) return null;
      return { type: 'stats', items, ...(hasText(item.note) ? { note: item.note } : {}) };
    }

    case 'takeaways': {
      const items = (item.items ?? []).map((t) => toInlineSpans(t.text?.[0])).filter((spans) => spans.length);
      return items.length ? { type: 'takeaways', items } : null;
    }

    case 'table': {
      const columns = item.columns ?? [];
      if (columns.length < 2) return null;
      // Pad/trim rows so a half-edited draft never breaks the grid.
      const rows = (item.rows ?? []).map((row) => columns.map((_, i) => row.cells?.[i] ?? ''));
      return { type: 'table', ...(hasText(item.caption) ? { caption: item.caption } : {}), columns, rows };
    }

    case 'cta': {
      const audience = clean(item.audience);
      if (!audience || !hasText(item.title) || !hasText(item.label)) return null;
      return { type: 'cta', audience, title: item.title, text: item.text ?? '', label: item.label };
    }

    case 'divider':
      return { type: 'divider' };

    default:
      return null;
  }
}

function toContent(raw: SanityContent | null): ArticleContent | null {
  if (!raw || !hasText(raw.title) || !hasText(raw.dek)) return null;
  return { title: raw.title, dek: raw.dek, blocks: toBlocks(raw.body) };
}

// ── Articles ──────────────────────────────────────────────────
function toSourceArticle(raw: SanityArticle): SourceArticle | null {
  const slug = clean(raw.slug);
  const category = toCategory(raw.category);
  const author = toAuthor(raw.author);
  const en = toContent(raw.en);
  const publishedAt = clean(raw.publishedAt);
  // Incomplete documents (possible while drafting) are left out, not crashed on.
  if (!slug || !category || !author || !en || !publishedAt) return null;

  const ur = toContent(raw.ur);
  const format = clean(raw.format);
  const cover = toMediaImage(raw.cover);
  const updatedAt = clean(raw.updatedAt);

  return {
    slug,
    category,
    author,
    format: format && FORMATS.includes(format) ? format : 'article',
    publishedAt,
    ...(updatedAt ? { updatedAt } : {}),
    tags: (raw.tags ?? []).map((t) => clean(t) as string).filter(Boolean),
    ...(cover ? { cover } : {}),
    content: ur ? { en, ur } : { en },
  };
}

export function toContentSource(
  articles: ARTICLES_QUERY_RESULT,
  categories: CATEGORIES_QUERY_RESULT,
  settings: SETTINGS_QUERY_RESULT,
): ContentSource {
  return {
    articles: articles.map(toSourceArticle).filter((a): a is SourceArticle => a !== null),
    categories: categories.map(toCategory).filter((c): c is Category => c !== null),
    featuredSlug: clean(settings?.featuredSlug) ?? null,
  };
}
