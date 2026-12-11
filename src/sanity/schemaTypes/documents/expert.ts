import { defineArrayMember, defineField, defineType } from 'sanity';
import { BadgeCheck } from 'lucide-react';
import { EXPERT_DOMAINS } from '@/lib/experts/domains';

// One profile in the Expert Network (/experts). Only public information
// belongs here: consent records, verification notes and engagement details
// stay in the master directory spreadsheet.
//
// Few fields are required, because some profiles are still sparse; the
// site hides whatever is empty.

/** A list of short phrases, edited as one row per item. */
function list(name: string, title: string, group: string, description?: string) {
  return defineField({
    name,
    title,
    type: 'array',
    group,
    description,
    of: [defineArrayMember({ type: 'string' })],
  });
}

export const expert = defineType({
  name: 'expert',
  title: 'Expert',
  type: 'document',
  icon: BadgeCheck,
  groups: [
    { name: 'profile', title: 'Profile', default: true },
    { name: 'expertise', title: 'Expertise' },
    { name: 'background', title: 'Background' },
    { name: 'display', title: 'Display' },
  ],
  fields: [
    // ── Profile ───────────────────────────────────────────────
    defineField({
      name: 'name',
      title: 'Full name',
      type: 'string',
      group: 'profile',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL',
      type: 'slug',
      group: 'profile',
      description: 'The profile’s address: /experts/<this>. Avoid changing it after publishing.',
      options: { source: 'name', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'headline', title: 'Professional title', type: 'string', group: 'profile' }),
    defineField({
      name: 'domain',
      title: 'Primary domain',
      type: 'string',
      group: 'profile',
      options: { list: [...EXPERT_DOMAINS] },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Profile summary',
      type: 'text',
      rows: 5,
      group: 'profile',
      description: 'A short, factual biography written in the third person.',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      group: 'profile',
      description: 'Optional — without one, the profile shows an initials portrait. Only add photos the expert has approved.',
      options: { hotspot: true },
    }),
    defineField({ name: 'city', title: 'City', type: 'string', group: 'profile' }),
    defineField({ name: 'country', title: 'Country', type: 'string', group: 'profile' }),
    defineField({
      name: 'portfolioUrl',
      title: 'Portfolio or professional profile',
      type: 'url',
      group: 'profile',
    }),

    // ── Expertise ─────────────────────────────────────────────
    list('specialisations', 'Specialisations', 'expertise'),
    list('services', 'Services offered', 'expertise'),
    list('skills', 'Core skills', 'expertise'),
    list('roles', 'Project roles', 'expertise'),
    list('tools', 'Technologies and platforms', 'expertise'),
    list('sectors', 'Industry sectors', 'expertise'),

    // ── Background ────────────────────────────────────────────
    defineField({
      name: 'experienceYears',
      title: 'Years of experience (minimum)',
      type: 'number',
      group: 'background',
      description: 'Use the figure the expert states. Don’t add years automatically.',
      validation: (rule) => rule.integer().min(0).max(60),
    }),
    defineField({ name: 'experienceAsOf', title: 'Experience stated on', type: 'date', group: 'background' }),
    list('highlights', 'Project highlights', 'background', 'Only approved, non-confidential examples.'),
    list('countries', 'Country experience', 'background'),
    list('education', 'Education', 'background'),
    list('certifications', 'Certifications and achievements', 'background'),
    list('languages', 'Languages', 'background'),
    list('deliveryModes', 'Delivery modes', 'background', 'On-site, Remote or Hybrid.'),

    // ── Display ───────────────────────────────────────────────
    defineField({
      name: 'isCore',
      title: 'Core team',
      type: 'boolean',
      group: 'display',
      description: 'Core team members are shown first, above the rest of the network.',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display order',
      type: 'number',
      group: 'display',
      description: 'Lower numbers appear first.',
      initialValue: 999,
    }),
    defineField({
      name: 'expertId',
      title: 'Directory ID',
      type: 'string',
      group: 'display',
      description: 'The ID in the master directory, e.g. KL-EXP-0001.',
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'displayOrder',
      by: [
        { field: 'order', direction: 'asc' },
        { field: 'name', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: { title: 'name', domain: 'domain', isCore: 'isCore', media: 'photo' },
    prepare: ({ title, domain, isCore, media }) => ({
      title: title || 'Unnamed expert',
      subtitle: [isCore ? 'Core team' : null, domain].filter(Boolean).join(' · '),
      media,
    }),
  },
});
