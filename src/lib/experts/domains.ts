// Capability domains an expert can belong to. The labels match the
// "Taxonomy" sheet of the Expert Network master directory, so keep them
// in step with it. Used by the Studio and by the /experts filters.
export const EXPERT_DOMAINS = [
  'Digital Technology & Software',
  'Data Centre & Critical Infrastructure',
  'IT, Networks & Connectivity',
  'Telecommunications & Fiber',
  'Architecture & Built Environment',
  'Project Management & Delivery',
  'Business & Technical Consultancy',
  'Electrical & Power Engineering',
  'Mechanical, HVAC & Building Services',
  'Industrial Automation & Controls',
  'Civil & Infrastructure Engineering',
  'Energy & Sustainability',
  'Safety, Quality & Compliance',
  'Supply Chain & Procurement',
] as const;

export type ExpertDomain = (typeof EXPERT_DOMAINS)[number];

export interface DomainStyle {
  /** Short form for chips and filter pills */
  short: string;
  /** Gradient stops; both are dark enough for white text */
  from: string;
  to: string;
}

const DOMAIN_STYLES: Partial<Record<ExpertDomain, DomainStyle>> = {
  'Digital Technology & Software':         { short: 'Digital & Software', from: '#0d47a1', to: '#082c63' },
  'Data Centre & Critical Infrastructure': { short: 'Data Centre',        from: '#1565c0', to: '#0d47a1' },
  'IT, Networks & Connectivity':           { short: 'IT & Networks',      from: '#00695c', to: '#004d40' },
  'Telecommunications & Fiber':            { short: 'Telecom & Fiber',    from: '#6a1b9a', to: '#4a148c' },
  'Architecture & Built Environment':      { short: 'Architecture',       from: '#b45309', to: '#7c2d12' },
  'Project Management & Delivery':         { short: 'Project Delivery',   from: '#2e7d32', to: '#1b5e20' },
  'Business & Technical Consultancy':      { short: 'Consultancy',        from: '#c2410c', to: '#9a3412' },
};

/** Colours and short label for a domain; unstyled domains fall back to brand blue. */
export function domainStyle(domain: string): DomainStyle {
  return DOMAIN_STYLES[domain as ExpertDomain] ?? { short: domain, from: '#0d47a1', to: '#082c63' };
}
