import type { SchemaTypeDefinition } from 'sanity';
import { article } from './documents/article';
import { author } from './documents/author';
import { category } from './documents/category';
import { articlenamaSettings } from './documents/articlenamaSettings';
import { expert } from './documents/expert';
import { localeString, localeText } from './objects/locale';
import { articleImage, imageCredit } from './objects/articleImage';
import { inlineText } from './objects/inlineText';
import { articleBody, articleContent } from './objects/articleBody';
import { BODY_BLOCK_TYPES } from './objects/bodyBlocks';

// All Sanity schema types. The Articlenama ones map onto the frontend's
// content model in src/lib/articles/types.ts (via src/sanity/adapters).
export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  article,
  category,
  author,
  articlenamaSettings,
  expert,
  // Objects
  localeString,
  localeText,
  imageCredit,
  articleImage,
  inlineText,
  articleContent,
  articleBody,
  ...BODY_BLOCK_TYPES,
];

/** Document types that exist exactly once (no "create new" for these). */
export const SINGLETON_TYPES = new Set(['articlenamaSettings']);
