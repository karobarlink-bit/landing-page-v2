import { defineField, defineType } from 'sanity';

// English is required, Roman Urdu optional — the site falls back to
// English wherever a Roman Urdu value is missing.

export const localeString = defineType({
  name: 'localeString',
  title: 'Text (EN + Roman Urdu)',
  type: 'object',
  options: { columns: 2 },
  fields: [
    defineField({ name: 'en', title: 'English', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'ur', title: 'Roman Urdu', type: 'string' }),
  ],
});

export const localeText = defineType({
  name: 'localeText',
  title: 'Paragraph (EN + Roman Urdu)',
  type: 'object',
  fields: [
    defineField({ name: 'en', title: 'English', type: 'text', rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: 'ur', title: 'Roman Urdu', type: 'text', rows: 2 }),
  ],
});
