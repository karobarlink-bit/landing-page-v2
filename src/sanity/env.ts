// Sanity connection settings, read once and checked. Public values are
// inlined into the browser bundle (NEXT_PUBLIC_*); tokens are server-only.

function required(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing environment variable ${name} — add it to .env.local (see the Sanity setup notes).`);
  }
  return value;
}

export const projectId = required(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  'NEXT_PUBLIC_SANITY_PROJECT_ID',
);

export const dataset = required(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  'NEXT_PUBLIC_SANITY_DATASET',
);

/** Pinned so Sanity API behaviour can't change under us. */
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2025-01-01';

/** Base path of the embedded Studio (app/studio/[[...tool]]). */
export const studioBasePath = '/studio';
