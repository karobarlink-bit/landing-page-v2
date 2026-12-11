import type { StructureResolver } from 'sanity/structure';
import { BadgeCheck, FileText, Languages, Layers, Settings, Star, Tag, UserRound } from 'lucide-react';

// Studio sidebar, organised around how editors work: write articles,
// find what still needs a Roman Urdu version, manage topics and authors,
// and maintain the Expert Network.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('All articles')
        .icon(FileText)
        .child(
          S.documentTypeList('article')
            .title('All articles')
            .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
        ),

      S.listItem()
        .title('Articles by topic')
        .icon(Layers)
        .child(
          S.documentTypeList('category')
            .title('Pick a topic')
            .defaultOrdering([{ field: 'order', direction: 'asc' }])
            .child((categoryId) =>
              S.documentList()
                .title('Articles')
                .schemaType('article')
                .filter('_type == "article" && category._ref == $categoryId')
                .params({ categoryId })
                .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
            ),
        ),

      S.listItem()
        .title('Missing Roman Urdu')
        .icon(Languages)
        .child(
          S.documentList()
            .title('Articles without a Roman Urdu version')
            .schemaType('article')
            .filter('_type == "article" && !defined(ur.title)')
            .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
        ),

      S.divider(),
      S.documentTypeListItem('category').title('Topics').icon(Tag),
      S.documentTypeListItem('author').title('Authors').icon(UserRound),

      S.divider(),
      S.listItem()
        .title('Articlenama settings')
        .icon(Settings)
        .child(S.document().schemaType('articlenamaSettings').documentId('articlenamaSettings').title('Articlenama settings')),

      S.divider(),
      S.listItem()
        .title('Core team')
        .icon(Star)
        .child(
          S.documentList()
            .title('Core team')
            .schemaType('expert')
            .filter('_type == "expert" && isCore == true')
            .defaultOrdering([{ field: 'order', direction: 'asc' }]),
        ),
      S.listItem()
        .title('All experts')
        .icon(BadgeCheck)
        .child(
          S.documentTypeList('expert')
            .title('All experts')
            .defaultOrdering([{ field: 'order', direction: 'asc' }]),
        ),
    ]);
