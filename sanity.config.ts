'use client';

// Sanity Studio configuration, embedded at /studio (src/app/studio).
// Also read by the Sanity CLI (schema extraction, TypeGen).

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { presentationTool } from 'sanity/presentation';
import { visionTool } from '@sanity/vision';
import { apiVersion, dataset, projectId, studioBasePath } from './src/sanity/env';
import { SINGLETON_TYPES, schemaTypes } from './src/sanity/schemaTypes';
import { structure } from './src/sanity/structure';
import { resolve } from './src/sanity/presentation/resolve';

export default defineConfig({
  name: 'karobarlink',
  title: 'KarobarLink',
  basePath: studioBasePath,
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Singletons can't be created from the "+" menu — they already exist.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },
  document: {
    // …nor deleted or duplicated.
    actions: (actions, { schemaType }) =>
      SINGLETON_TYPES.has(schemaType)
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
  plugins: [
    structureTool({ structure }),
    // Live preview: the real site beside the editor, updating as you type,
    // with click-to-edit. Same origin as the Studio, so no extra CORS setup.
    presentationTool({
      title: 'Live preview',
      resolve,
      previewUrl: {
        initial: '/articlenama',
        previewMode: { enable: '/api/draft-mode/enable' },
      },
    }),
    // GROQ playground — handy for checking queries against real content.
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
