import { defineArrayMember, defineType } from 'sanity';
import { linkAnnotation } from './link';

// A single rich-text paragraph: bold, italic and links only. Used inside
// blocks (callouts, takeaways) that the design renders as one paragraph.
export const inlineText = defineType({
  name: 'inlineText',
  title: 'Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{ title: 'Normal', value: 'normal' }],
      lists: [],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
        annotations: [linkAnnotation],
      },
    }),
  ],
  validation: (rule) => rule.max(1).error('Keep this to a single paragraph.'),
});
