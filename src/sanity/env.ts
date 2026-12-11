// Sanity connection settings, read once and checked. Public values are
// inlined into the browser bundle (NEXT_PUBLIC_*); tokens are server-only.

//
// When the project ID or dataset is missing (e.g. a design preview deploy
// with no secrets), the site still builds: Sanity-backed pages render empty
// and the Studio shows a placeholder project. Set both in production.

/** True when the Sanity project ID and dataset are both set. */
export const sanityConfigured = Boolean(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_DATASET,
);

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'not-configured';

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

/** Pinned so Sanity API behaviour can't change under us. */
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2025-01-01';

/** Base path of the embedded Studio (app/studio/[[...tool]]). */
export const studioBasePath = '/studio';
