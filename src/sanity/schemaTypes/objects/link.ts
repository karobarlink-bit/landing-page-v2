import { defineField } from 'sanity';
import { Link2 } from 'lucide-react';

// Inline link mark. Relative links (/articlenama/...) stay in the site;
// absolute ones open in a new tab (see components/articlenama/blocks/InlineText).
export const linkAnnotation = {
  name: 'link',
  type: 'object',
  title: 'Link',
  icon: Link2,
  fields: [
    defineField({
      name: 'href',
      title: 'URL',
      type: 'url',
      description: 'A full link (https://…) or a page on this site (/articlenama/…).',
      validation: (rule) =>
        rule.required().uri({ allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel'] }),
    }),
  ],
};
