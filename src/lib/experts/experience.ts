// Ordering and grouping by experience. The figure is a minimum number of
// years, for a person's work overall rather than per skill.
import type { ExpertSummary } from './types';

const BANDS = [
  { id: 'veteran', title: '15+ years', note: 'Deep, long-run experience', min: 15 },
  { id: 'senior', title: '10 to 14 years', note: 'Seasoned practitioners', min: 10 },
  { id: 'established', title: 'Under 10 years', note: 'Established specialists', min: 0 },
] as const;

// For any profile added without a figure
const UNSTATED = { id: 'unstated', title: 'Also in the network', note: 'More specialists' } as const;

/** Most experienced first; people without a figure keep their order, last. */
export function byExperience(experts: ExpertSummary[]): ExpertSummary[] {
  return [...experts].sort((a, b) => (b.experienceYears ?? -1) - (a.experienceYears ?? -1));
}

/** The experts split into bands, most experienced first. Empty bands are left out. */
export function experienceBands(experts: ExpertSummary[]) {
  const sorted = byExperience(experts);
  let ceiling = Infinity;
  const bands = BANDS.map(({ id, title, note, min }) => {
    const max = ceiling;
    ceiling = min;
    return {
      id: id as string,
      title: title as string,
      note: note as string,
      experts: sorted.filter(({ experienceYears: years }) => years !== null && years >= min && years < max),
    };
  });
  bands.push({ ...UNSTATED, experts: sorted.filter((expert) => expert.experienceYears === null) });
  return bands.filter((band) => band.experts.length > 0);
}
