import { defineField, defineType } from 'sanity';
import { Tag } from 'lucide-react';
import { GRADIENT_PRESETS, ICON_PRESETS, gradientFor } from '@/lib/articles/presets';
import { GradientInput } from '@/sanity/components/GradientInput';

/** A topic (category). Order controls the filter pills and topic tiles. */
export const category = defineType({
  name: 'category',
  title: 'Topic',
  type: 'document',
  icon: Tag,
  fields: [
    defineField({ name: 'label', title: 'Name', type: 'localeString', validation: (rule) => rule.required() }),
    defineField({
      name: 'slug',
      title: 'URL key',
      type: 'slug',
      description: 'Used in filter links like /articlenama?topic=workers. Avoid changing it after launch.',
      options: { source: 'label.en', maxLength: 40 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'description', title: 'Description', type: 'localeText', validation: (rule) => rule.required() }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      options: { list: ICON_PRESETS.map(({ value, title }) => ({ value, title })) },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'gradient',
      title: 'Colour',
      type: 'string',
      options: { list: GRADIENT_PRESETS.map(({ value, title }) => ({ value, title })) },
      components: { input: GradientInput },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Lower numbers appear first in the topic filters.',
      initialValue: 100,
    }),
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'label.en', subtitle: 'label.ur', gradient: 'gradient' },
    prepare: ({ title, subtitle, gradient }) => {
      const { from, to } = gradientFor(gradient);
      return {
        title,
        subtitle,
        media: <span style={{ display: 'block', width: '100%', height: '100%', background: `linear-gradient(135deg, ${from}, ${to})` }} />,
      };
    },
  },
});
