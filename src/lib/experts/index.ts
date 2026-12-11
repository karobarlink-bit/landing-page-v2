// Where Expert Network content comes from: Sanity. Pages only use the
// functions here.

import 'server-only';
import { stegaClean } from 'next-sanity';
import { fetchOptions } from '@/sanity/lib/fetchOptions';
import { sanityFetch } from '@/sanity/lib/live';
import { EXPERTS_QUERY, EXPERT_QUERY } from '@/sanity/lib/queries';
import type { EXPERTS_QUERY_RESULT, EXPERT_QUERY_RESULT } from '@/sanity/sanity.types';
import type { Expert, ExpertSummary } from './types';

// In the Studio's preview, text carries invisible click-to-edit markers.
// Names, titles and summaries keep them; anything used to sort, filter,
// split or link has them removed.
const clean = <T>(value: T): T => stegaClean(value) as T;

/** Every expert in display order. */
export async function getExperts(): Promise<ExpertSummary[]> {
  const { data } = await sanityFetch({ query: EXPERTS_QUERY, ...(await fetchOptions()) });

  return ((data as EXPERTS_QUERY_RESULT | null) ?? []).map((expert) => ({
    id: expert._id,
    slug: clean(expert.slug) ?? '',
    name: expert.name ?? '',
    headline: expert.headline ?? null,
    domain: clean(expert.domain) ?? '',
    city: clean(expert.city) ?? null,
    experienceYears: expert.experienceYears ?? null,
    specialisations: clean(expert.specialisations) ?? [],
    skills: clean(expert.skills) ?? [],
    tools: clean(expert.tools) ?? [],
    photoUrl: clean(expert.photoUrl) ?? null,
    isCore: expert.isCore === true,
  }));
}

/** One highlight per achievement: some entries pack several, split by ";". */
function splitHighlights(items: string[]): string[] {
  return items
    .flatMap((item) => item.split(/;\s+/))
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => item[0].toUpperCase() + item.slice(1));
}

/** A full profile, or null if there's nobody at that address. */
export async function getExpert(slug: string): Promise<Expert | null> {
  const { data } = await sanityFetch({ query: EXPERT_QUERY, params: { slug }, ...(await fetchOptions()) });
  const expert = data as EXPERT_QUERY_RESULT;
  if (!expert) return null;

  return {
    id: expert._id,
    slug: clean(expert.slug) ?? slug,
    name: expert.name ?? '',
    headline: expert.headline ?? null,
    domain: clean(expert.domain) ?? '',
    summary: expert.summary ?? null,
    city: clean(expert.city) ?? null,
    country: clean(expert.country) ?? null,
    experienceYears: expert.experienceYears ?? null,
    experienceAsOf: clean(expert.experienceAsOf) ?? null,
    specialisations: clean(expert.specialisations) ?? [],
    services: clean(expert.services) ?? [],
    skills: clean(expert.skills) ?? [],
    roles: clean(expert.roles) ?? [],
    tools: clean(expert.tools) ?? [],
    sectors: clean(expert.sectors) ?? [],
    highlights: splitHighlights(clean(expert.highlights) ?? []),
    countries: clean(expert.countries) ?? [],
    education: clean(expert.education) ?? [],
    certifications: clean(expert.certifications) ?? [],
    languages: clean(expert.languages) ?? [],
    deliveryModes: clean(expert.deliveryModes) ?? [],
    portfolioUrl: clean(expert.portfolioUrl) ?? null,
    photoUrl: clean(expert.photoUrl) ?? null,
    isCore: expert.isCore === true,
  };
}
