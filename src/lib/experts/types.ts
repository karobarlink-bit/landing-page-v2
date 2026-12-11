/** What the /experts page needs to know about one person. */
export interface ExpertSummary {
  id: string;
  slug: string;
  name: string;
  headline: string | null;
  domain: string;
  city: string | null;
  experienceYears: number | null;
  specialisations: string[];
  skills: string[];
  tools: string[];
  photoUrl: string | null;
  isCore: boolean;
}

/** Everything a profile page shows. Empty lists and nulls are hidden. */
export interface Expert extends ExpertSummary {
  summary: string | null;
  country: string | null;
  experienceAsOf: string | null;
  services: string[];
  roles: string[];
  sectors: string[];
  highlights: string[];
  countries: string[];
  education: string[];
  certifications: string[];
  languages: string[];
  deliveryModes: string[];
  portfolioUrl: string | null;
}
