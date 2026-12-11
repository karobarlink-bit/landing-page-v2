import { defineArrayMember, defineField, defineType } from 'sanity';
import { FileText, Languages } from 'lucide-react';

type Content = { title?: string; dek?: string; body?: unknown[] } | undefined;

const FORMATS = [
  { title: 'Article', value: 'article' },
  { title: 'Guide', value: 'guide' },
  { title: 'Story', value: 'story' },
  { title: 'Video', value: 'video' },
];

function missingParts(content: Content): string[] {
  const missing: string[] = [];
  if (!content?.title?.trim()) missing.push('title');
  if (!content?.dek?.trim()) missing.push('summary');
  if (!content?.body?.length) missing.push('body');
  return missing;
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export const article = defineType({
  name: 'article',
  title: 'Article',
  type: 'document',
  icon: FileText,
  groups: [
    { name: 'details', title: 'Details', default: true },
    { name: 'english', title: 'English' },
    { name: 'urdu', title: 'Roman Urdu', icon: Languages },
  ],
  fields: [
    // ── English (required) ────────────────────────────────────
    defineField({
      name: 'en',
      title: 'English',
      type: 'articleContent',
      group: 'english',
      validation: (rule) =>
        rule.custom((value: Content) => {
          const missing = missingParts(value);
          return missing.length ? `English needs a ${missing.join(', ')}.` : true;
        }),
    }),

    // ── Roman Urdu (optional, all-or-nothing) ─────────────────
    defineField({
      name: 'ur',
      title: 'Roman Urdu',
      type: 'articleContent',
      group: 'urdu',
      description:
        'Optional. Leave completely empty to show English with a “Roman Urdu version coming soon” note — or fill in title, summary and body together.',
      validation: (rule) =>
        rule.custom((value: Content) => {
          const started = Boolean(value?.title || value?.dek || value?.body?.length);
          if (!started) return true;
          const missing = missingParts(value);
          return missing.length ? `Roman Urdu is half-filled — add a ${missing.join(', ')}, or clear it.` : true;
        }),
    }),

    // ── Details ───────────────────────────────────────────────
    defineField({
      name: 'slug',
      title: 'URL',
      type: 'slug',
      group: 'details',
      description: 'The article’s address: /articlenama/<this>. Generated from the English title — avoid changing it after publishing.',
      options: { source: 'en.title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Topic',
      type: 'reference',
      to: [{ type: 'category' }],
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'format',
      title: 'Format',
      type: 'string',
      group: 'details',
      initialValue: 'article',
      options: { layout: 'radio', direction: 'horizontal', list: FORMATS },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cover',
      title: 'Cover image',
      type: 'articleImage',
      group: 'details',
      description: 'Optional — without one, the article gets an artwork cover in its topic’s colours. Click “Edit” on the image to set the focus point.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published on',
      type: 'date',
      group: 'details',
      initialValue: today,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated on',
      type: 'date',
      group: 'details',
      description: 'Optional — set when you make a meaningful update.',
      validation: (rule) =>
        rule.custom((value: string | undefined, context) => {
          const published = (context.document as { publishedAt?: string } | undefined)?.publishedAt;
          return value && published && value < published ? 'Can’t be earlier than the publish date.' : true;
        }),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      group: 'details',
      description: 'Lower-case keywords, e.g. “solar”, “monsoon”. Shown at the end of the article and used for search and related articles.',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
      validation: (rule) => rule.max(8).warning('More than 8 tags rarely helps.'),
    }),
  ],
  orderings: [
    { title: 'Newest first', name: 'publishedDesc', by: [{ field: 'publishedAt', direction: 'desc' }] },
  ],
  preview: {
    select: {
      title: 'en.title',
      topic: 'category.label.en',
      date: 'publishedAt',
      urduTitle: 'ur.title',
      media: 'cover',
    },
    prepare: ({ title, topic, date, urduTitle, media }) => ({
      title: title || 'Untitled article',
      subtitle: [topic, date, urduTitle ? 'Roman Urdu ✓' : 'Roman Urdu —'].filter(Boolean).join(' · '),
      media,
    }),
  },
});
