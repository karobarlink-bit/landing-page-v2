import { defineArrayMember, defineField, defineType } from 'sanity';
import { ListTodo } from 'lucide-react';
import { LeadStyle } from '@/sanity/components/EditorStyles';
import { linkAnnotation } from './link';
import { BODY_BLOCK_NAMES } from './bodyBlocks';

type BodyBlock = { _type: string; style?: string };

/** The article body: rich text plus the custom blocks, in any order. */
export const articleBody = defineType({
  name: 'articleBody',
  title: 'Body',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraph', value: 'normal' },
        { title: 'Lead paragraph', value: 'lead', component: LeadStyle },
        { title: 'Section heading', value: 'h2' },
        { title: 'Subheading', value: 'h3' },
      ],
      lists: [
        { title: 'Bullets', value: 'bullet' },
        { title: 'Numbered', value: 'number' },
        { title: 'Checklist', value: 'check', icon: ListTodo },
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
        annotations: [linkAnnotation],
      },
    }),
    ...BODY_BLOCK_NAMES.map((type) => defineArrayMember({ type })),
  ],
  validation: (rule) => [
    rule.required().min(1).error('Write at least one paragraph.'),
    rule.custom((blocks: BodyBlock[] | undefined) => {
      const hasHeading = (blocks ?? []).some((b) => b._type === 'block' && b.style === 'h2');
      return hasHeading ? true : 'No section headings — the article will have no “Contents” list.';
    }).warning(),
  ],
});

/** Title, summary and body for one language. */
export const articleContent = defineType({
  name: 'articleContent',
  title: 'Content',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => [
        rule.max(100).error('Titles over 100 characters break the card and share-image layouts.'),
        rule.max(80).warning('Long title — it will wrap to 4+ lines on article cards.'),
      ],
    }),
    defineField({
      name: 'dek',
      title: 'Summary',
      type: 'text',
      rows: 3,
      description: 'One or two sentences under the title. Also used on cards and in search results.',
      validation: (rule) => [
        rule.max(240).error('Keep the summary under 240 characters.'),
        rule.max(200).warning('Long summary — cards will cut it off after 3 lines.'),
      ],
    }),
    defineField({ name: 'body', title: 'Body', type: 'articleBody' }),
  ],
});
