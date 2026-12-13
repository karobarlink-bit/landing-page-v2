// Shared shape and validation for the proposal form (client + /api/proposal).

export const PROJECT_TYPES = ['New Office Setup', 'Renovation', 'Ongoing Maintenance', 'Foreign Company Launch'] as const;
export const AREA_SIZES = ['Under 2,000 sq ft', '2,000–5,000 sq ft', '5,000+ sq ft'] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];
export type AreaSize = (typeof AREA_SIZES)[number];

export interface ProposalInput {
  projectType: ProjectType;
  location: string;
  areaSize: AreaSize;
  name: string;
  company: string;
  whatsapp: string;
}

export type ProposalErrors = Partial<Record<keyof ProposalInput, string>>;

/** Normalises a Pakistani mobile number to +92XXXXXXXXXX, or null if it isn't one. */
export function normalisePkMobile(raw: string): string | null {
  let d = raw.replace(/\D/g, '');
  if (d.startsWith('0092')) d = d.slice(4);
  else if (d.startsWith('92')) d = d.slice(2);
  else if (d.startsWith('0')) d = d.slice(1);
  return /^3\d{9}$/.test(d) ? `+92${d}` : null;
}

export function validateProposal(body: unknown): { ok: true; data: ProposalInput } | { ok: false; errors: ProposalErrors } {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const str = (k: string) => (typeof b[k] === 'string' ? (b[k] as string).trim() : '');
  const errors: ProposalErrors = {};

  const projectType = str('projectType') as ProjectType;
  if (!PROJECT_TYPES.includes(projectType)) errors.projectType = 'Pick a project type.';
  const areaSize = str('areaSize') as AreaSize;
  if (!AREA_SIZES.includes(areaSize)) errors.areaSize = 'Pick an approximate size.';
  const location = str('location');
  if (location.length < 3 || location.length > 120) errors.location = 'Add the city and sector.';
  const name = str('name');
  if (name.length < 2 || name.length > 80) errors.name = 'Add your full name.';
  const company = str('company');
  if (company.length > 120) errors.company = 'Company name is too long.';
  const whatsapp = normalisePkMobile(str('whatsapp'));
  if (!whatsapp) errors.whatsapp = 'Enter a Pakistani mobile number, e.g. 300 1234567.';

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { projectType, areaSize, location, name, company, whatsapp: whatsapp! } };
}
