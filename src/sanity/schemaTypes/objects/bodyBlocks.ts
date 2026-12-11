import { defineArrayMember, defineField, defineType } from 'sanity';
import {
  BarChart3, Image as ImageIcon, Images, ListChecks, Megaphone, Minus,
  PlayCircle, Quote, Table2, TriangleAlert,
} from 'lucide-react';
import { youtubeIdFromUrl } from '@/lib/articles/youtube';

// Custom blocks for the article body. Each mirrors a member of the
// ArticleBlock union (src/lib/articles/types.ts) and carries the limits
// the design was built for, so editors can't publish a broken layout.

/** Plain text from a one-paragraph inlineText value, for previews. */
function inlinePreview(value: unknown): string {
  const blocks = Array.isArray(value) ? value : [];
  return blocks
    .flatMap((b: { children?: { text?: string }[] }) => b.children ?? [])
    .map((c) => c.text ?? '')
    .join('');
}

const bodyImage = defineType({
  name: 'bodyImage',
  title: 'Image',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({ name: 'image', title: 'Image', type: 'articleImage', validation: (rule) => rule.required() }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
    defineField({
      name: 'layout',
      title: 'Width',
      type: 'string',
      initialValue: 'inset',
      options: {
        layout: 'radio',
        direction: 'horizontal',
        list: [
          { title: 'Text width', value: 'inset' },
          { title: 'Wide', value: 'wide' },
          { title: 'Full screen width', value: 'full' },
        ],
      },
    }),
  ],
  preview: {
    select: { media: 'image', caption: 'caption', alt: 'image.alt', layout: 'layout' },
    prepare: ({ media, caption, alt, layout }) => ({
      title: caption || alt || 'Image',
      subtitle: `Image · ${layout === 'wide' ? 'wide' : layout === 'full' ? 'full width' : 'text width'}`,
      media,
    }),
  },
});

const gallery = defineType({
  name: 'gallery',
  title: 'Gallery',
  type: 'object',
  icon: Images,
  fields: [
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [defineArrayMember({ type: 'articleImage' })],
      options: { layout: 'grid' },
      validation: (rule) => rule.required().min(2).max(4).error('A gallery shows 2–4 images.'),
    }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
  ],
  preview: {
    select: { images: 'images', caption: 'caption', media: 'images.0' },
    prepare: ({ images, caption, media }) => ({
      title: caption || 'Gallery',
      subtitle: `Gallery · ${Array.isArray(images) ? images.length : 0} images`,
      media,
    }),
  },
});

const video = defineType({
  name: 'video',
  title: 'Video',
  type: 'object',
  icon: PlayCircle,
  fields: [
    defineField({
      name: 'provider',
      title: 'Source',
      type: 'string',
      initialValue: 'youtube',
      options: {
        layout: 'radio',
        direction: 'horizontal',
        list: [
          { title: 'YouTube link', value: 'youtube' },
          { title: 'Upload a file', value: 'file' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube link',
      type: 'url',
      description: 'Paste the normal link from the address bar or the Share button.',
      hidden: ({ parent }) => parent?.provider !== 'youtube',
      validation: (rule) =>
        rule.custom((value: string | undefined, context) => {
          const parent = context.parent as { provider?: string } | undefined;
          if (parent?.provider !== 'youtube') return true;
          if (!value) return 'Add the YouTube link.';
          return youtubeIdFromUrl(value) ? true : 'That doesn’t look like a YouTube video link.';
        }),
    }),
    defineField({
      name: 'file',
      title: 'Video file',
      type: 'file',
      options: { accept: 'video/mp4,video/webm' },
      hidden: ({ parent }) => parent?.provider !== 'file',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as { provider?: string } | undefined;
          return parent?.provider === 'file' && !value ? 'Upload the video file.' : true;
        }),
    }),
    defineField({
      name: 'poster',
      title: 'Poster image',
      type: 'image',
      description: 'Shown before the video plays.',
      hidden: ({ parent }) => parent?.provider !== 'file',
    }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'Optional, e.g. 4:32. Leave empty if unsure.',
      validation: (rule) => rule.regex(/^\d{1,2}:\d{2}(:\d{2})?$/, { name: 'm:ss' }),
    }),
  ],
  preview: {
    select: { title: 'title', provider: 'provider', url: 'youtubeUrl' },
    prepare: ({ title, provider, url }) => ({
      title: title || 'Video',
      subtitle: provider === 'file' ? 'Video · uploaded file' : `Video · YouTube ${youtubeIdFromUrl(url) ?? ''}`,
    }),
  },
});

const quote = defineType({
  name: 'quote',
  title: 'Pull quote',
  type: 'object',
  icon: Quote,
  fields: [
    defineField({
      name: 'text',
      title: 'Quote',
      type: 'text',
      rows: 3,
      validation: (rule) => [
        rule.required(),
        rule.max(240).warning('Pull quotes read best under ~240 characters.'),
      ],
    }),
    defineField({ name: 'attribution', title: 'Who said it', type: 'string' }),
    defineField({ name: 'role', title: 'Their role / city', type: 'string', description: 'e.g. AC technician, Lahore' }),
  ],
  preview: {
    select: { title: 'text', attribution: 'attribution' },
    prepare: ({ title, attribution }) => ({ title: `“${title ?? ''}”`, subtitle: `Quote${attribution ? ` · ${attribution}` : ''}` }),
  },
});

const callout = defineType({
  name: 'callout',
  title: 'Callout',
  type: 'object',
  icon: TriangleAlert,
  fields: [
    defineField({
      name: 'tone',
      title: 'Type',
      type: 'string',
      initialValue: 'tip',
      options: {
        layout: 'radio',
        direction: 'horizontal',
        list: [
          { title: '💡 Tip (blue)', value: 'tip' },
          { title: '⚠️ Warning (yellow)', value: 'warning' },
          { title: '💵 Money (green)', value: 'money' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'string',
      description: 'Optional — defaults to “Tip”, “Heads up” or “Money matters”.',
    }),
    defineField({ name: 'text', title: 'Text', type: 'inlineText', validation: (rule) => rule.required().min(1) }),
  ],
  preview: {
    select: { title: 'title', tone: 'tone', text: 'text' },
    prepare: ({ title, tone, text }) => ({
      title: title || inlinePreview(text) || 'Callout',
      subtitle: `Callout · ${tone ?? 'tip'}`,
    }),
  },
});

const stats = defineType({
  name: 'stats',
  title: 'Stats',
  type: 'object',
  icon: BarChart3,
  fields: [
    defineField({
      name: 'items',
      title: 'Numbers',
      type: 'array',
      validation: (rule) => rule.required().min(2).max(4).error('Show 2–4 numbers.'),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'statItem',
          fields: [
            defineField({
              name: 'value',
              title: 'Number',
              type: 'number',
              description: 'Counts up on screen. Decimals are kept (4.8 stays 4.8).',
              validation: (rule) => rule.required(),
            }),
            defineField({ name: 'prefix', title: 'Before the number', type: 'string', description: 'e.g. "PKR "' }),
            defineField({ name: 'suffix', title: 'After the number', type: 'string', description: 'e.g. "★", " km", "%"' }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (rule) => [rule.required(), rule.max(48).warning('Short labels fit the tiles best.')],
            }),
          ],
          preview: {
            select: { value: 'value', prefix: 'prefix', suffix: 'suffix', label: 'label' },
            prepare: ({ value, prefix, suffix, label }) => ({ title: `${prefix ?? ''}${value ?? ''}${suffix ?? ''}`, subtitle: label }),
          },
        }),
      ],
    }),
    defineField({
      name: 'note',
      title: 'Note',
      type: 'string',
      description: 'Shown small under the numbers — e.g. “Illustrative figures.”',
    }),
  ],
  preview: {
    select: { items: 'items' },
    prepare: ({ items }) => ({
      title: (Array.isArray(items) ? items : []).map((i: { prefix?: string; value?: number; suffix?: string }) => `${i.prefix ?? ''}${i.value ?? ''}${i.suffix ?? ''}`).join(' · ') || 'Stats',
      subtitle: 'Stats',
    }),
  },
});

const takeaways = defineType({
  name: 'takeaways',
  title: 'Key takeaways',
  type: 'object',
  icon: ListChecks,
  fields: [
    defineField({
      name: 'items',
      title: 'Points',
      type: 'array',
      validation: (rule) => rule.required().min(2).max(5).error('Use 2–5 takeaways.'),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'takeaway',
          fields: [defineField({ name: 'text', title: 'Point', type: 'inlineText', validation: (rule) => rule.required().min(1) })],
          preview: { select: { text: 'text' }, prepare: ({ text }) => ({ title: inlinePreview(text) || 'Point' }) },
        }),
      ],
    }),
  ],
  preview: {
    select: { items: 'items' },
    prepare: ({ items }) => ({ title: 'Key takeaways', subtitle: `${Array.isArray(items) ? items.length : 0} points` }),
  },
});

const table = defineType({
  name: 'table',
  title: 'Table',
  type: 'object',
  icon: Table2,
  fields: [
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
    defineField({
      name: 'columns',
      title: 'Column headings',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (rule) => rule.required().min(2).max(4).error('Tables need 2–4 columns so they stay readable on phones.'),
    }),
    defineField({
      name: 'rows',
      title: 'Rows',
      type: 'array',
      validation: (rule) =>
        rule.required().min(1).custom((rows: { cells?: string[] }[] | undefined, context) => {
          const columns = (context.parent as { columns?: string[] } | undefined)?.columns?.length ?? 0;
          const bad = (rows ?? []).findIndex((row) => (row.cells?.length ?? 0) !== columns);
          return bad === -1 ? true : `Row ${bad + 1} needs exactly ${columns} cells (one per column).`;
        }),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'tableRow',
          fields: [defineField({ name: 'cells', title: 'Cells', type: 'array', of: [defineArrayMember({ type: 'string' })] })],
          preview: { select: { cells: 'cells' }, prepare: ({ cells }) => ({ title: (cells ?? []).join(' | ') || 'Empty row' }) },
        }),
      ],
    }),
  ],
  preview: {
    select: { caption: 'caption', columns: 'columns', rows: 'rows' },
    prepare: ({ caption, columns, rows }) => ({
      title: caption || (columns ?? []).join(' | ') || 'Table',
      subtitle: `Table · ${(columns ?? []).length} columns × ${(rows ?? []).length} rows`,
    }),
  },
});

const cta = defineType({
  name: 'cta',
  title: 'Call to action',
  type: 'object',
  icon: Megaphone,
  description: 'A blue card with a yellow button into the KarobarLink app.',
  fields: [
    defineField({
      name: 'audience',
      title: 'Button goes to',
      type: 'string',
      initialValue: 'client',
      options: {
        layout: 'radio',
        list: [
          { title: 'Client sign-up (people who need a service)', value: 'client' },
          { title: 'Worker sign-up', value: 'worker' },
          { title: 'Business sign-up', value: 'business' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'title', title: 'Heading', type: 'string', validation: (rule) => [rule.required(), rule.max(60).warning('Keep the heading short.')] }),
    defineField({ name: 'text', title: 'Text', type: 'string', validation: (rule) => [rule.required(), rule.max(140).warning('One short sentence works best.')] }),
    defineField({ name: 'label', title: 'Button text', type: 'string', validation: (rule) => [rule.required(), rule.max(28).error('Button text must fit on one line (max 28 characters).')] }),
  ],
  preview: {
    select: { title: 'title', audience: 'audience', label: 'label' },
    prepare: ({ title, audience, label }) => ({ title: title || 'Call to action', subtitle: `CTA · “${label ?? ''}” → ${audience ?? ''} sign-up` }),
  },
});

const divider = defineType({
  name: 'divider',
  title: 'Divider',
  type: 'object',
  icon: Minus,
  // Sanity objects need a field; this one is never shown to editors.
  fields: [defineField({ name: 'style', type: 'string', initialValue: 'dots', hidden: true, readOnly: true })],
  preview: { prepare: () => ({ title: '• • •', subtitle: 'Divider' }) },
});

export const BODY_BLOCK_TYPES = [bodyImage, gallery, video, quote, callout, stats, takeaways, table, cta, divider];

/** Block names, in the order they appear in the editor's insert menu. */
export const BODY_BLOCK_NAMES = BODY_BLOCK_TYPES.map((t) => t.name);
