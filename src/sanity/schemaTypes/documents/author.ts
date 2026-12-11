import { defineField, defineType } from 'sanity';
import { UserRound } from 'lucide-react';
import { AVATAR_TONE_PRESETS } from '@/lib/articles/presets';

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  icon: UserRound,
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'role', title: 'Role', type: 'localeString', validation: (rule) => rule.required() }),
    defineField({
      name: 'bio',
      title: 'Short bio',
      type: 'localeText',
      description: 'One sentence, shown in the author card at the end of each article.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tone',
      title: 'Avatar colour',
      type: 'string',
      description: 'The avatar shows the author’s initials on this colour.',
      initialValue: 'blue',
      options: { layout: 'radio', direction: 'horizontal', list: AVATAR_TONE_PRESETS },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: 'name', subtitle: 'role.en' } },
});
