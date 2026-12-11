import { defineField, defineType } from 'sanity';

// Every image carries alt text (required) and an optional credit.
// Hotspot lets editors mark the subject, so cropped covers keep it in frame.

export const imageCredit = defineType({
  name: 'imageCredit',
  title: 'Credit',
  type: 'object',
  options: { collapsible: true, collapsed: true, columns: 2 },
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', description: 'e.g. Unsplash, or the photographer' }),
    defineField({ name: 'href', title: 'Link', type: 'url' }),
  ],
});

export const articleImage = defineType({
  name: 'articleImage',
  title: 'Image',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe the photo for people using screen readers, e.g. "An electrician fixing a meter panel".',
      validation: (rule) => rule.required().error('Alt text is required — it is read aloud to blind and low-vision readers.'),
    }),
    defineField({ name: 'credit', title: 'Credit', type: 'imageCredit' }),
  ],
});
