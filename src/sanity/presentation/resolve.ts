import { defineDocuments, defineLocations, type PresentationPluginOptions } from 'sanity/presentation';

// Tells the Studio's Presentation tool where content appears on the site:
// opening a page in the preview selects its document, and each document
// lists the pages it shows up on.

export const resolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: defineDocuments([
    { route: '/articlenama/:slug', filter: `_type == "article" && slug.current == $slug` },
    { route: '/articlenama', filter: `_id == "articlenamaSettings"` },
    { route: '/experts/:slug', filter: `_type == "expert" && slug.current == $slug` },
  ]),
  locations: {
    expert: defineLocations({
      select: { title: 'name', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          ...(doc?.slug ? [{ title: doc.title || 'Unnamed expert', href: `/experts/${doc.slug}` }] : []),
          { title: 'Experts (everyone)', href: '/experts' },
        ],
      }),
    }),
    article: defineLocations({
      select: { title: 'en.title', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          ...(doc?.slug ? [{ title: doc.title || 'Untitled article', href: `/articlenama/${doc.slug}` }] : []),
          { title: 'Articlenama (all articles)', href: '/articlenama' },
        ],
      }),
    }),
    category: defineLocations({
      select: { title: 'label.en', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: doc?.slug ? [{ title: `${doc.title} — topic filter`, href: `/articlenama?topic=${doc.slug}` }] : [],
      }),
    }),
    articlenamaSettings: defineLocations({
      message: 'Controls the featured story on the Articlenama page',
      locations: [{ title: 'Articlenama', href: '/articlenama' }],
    }),
  },
};
