// Sanity CLI configuration (`npx sanity ...`). The Studio itself is
// embedded in the Next app at /studio, so it's never deployed separately.

import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  },
  // `npm run typegen` → extracts the schema, then generates query result types.
  typegen: {
    path: './src/sanity/lib/**/*.{ts,tsx}',
    schema: './src/sanity/extract.json',
    generates: './src/sanity/sanity.types.ts',
  },
});
