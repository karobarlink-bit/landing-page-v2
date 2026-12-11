import { defineField, defineType } from 'sanity';
import { Settings } from 'lucide-react';

/** Singleton: one featured-article picker for the whole index page. */
export const articlenamaSettings = defineType({
  name: 'articlenamaSettings',
  title: 'Articlenama settings',
  type: 'document',
  icon: Settings,
  fields: [
    defineField({
      name: 'featured',
      title: 'Featured article',
      type: 'reference',
      to: [{ type: 'article' }],
      description: 'Shown as the big story under the Articlenama hero. If empty, the newest article is featured.',
    }),
  ],
  preview: { prepare: () => ({ title: 'Articlenama settings' }) },
});
