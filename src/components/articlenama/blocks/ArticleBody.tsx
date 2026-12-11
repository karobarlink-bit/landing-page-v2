'use client';

import { motion } from 'motion/react';
import type { ArticleBlock, Locale } from '@/lib/articles/types';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { DividerBlock, HeadingBlock, ListBlock, ParagraphBlock, SubheadingBlock } from './TextBlocks';
import { GalleryBlock, ImageBlock } from './MediaBlocks';
import { CalloutBlock, CtaBlock, QuoteBlock, StatsBlock, TableBlock, TakeawaysBlock } from './HighlightBlocks';
import VideoBlock from './VideoBlock';

// Blocks with their own entrance choreography; the rest get a plain fade-up.
const SELF_ANIMATED = new Set<ArticleBlock['type']>([
  'image', 'gallery', 'quote', 'callout', 'stats', 'list', 'takeaways', 'table', 'cta', 'divider',
]);

function renderBlock(block: ArticleBlock, locale: Locale) {
  const copy = ARTICLENAMA_COPY[locale];
  const mediaLabels = {
    open: copy.reader.openImage,
    close: copy.reader.close,
    previous: copy.reader.previousImage,
    next: copy.reader.nextImage,
    count: copy.reader.imageCount,
  };

  switch (block.type) {
    case 'paragraph':  return <ParagraphBlock text={block.text} lead={block.lead} />;
    case 'heading':    return <HeadingBlock id={block.id} text={block.text} anchorLabel={copy.reader.linkToSection} />;
    case 'subheading': return <SubheadingBlock text={block.text} />;
    case 'list':       return <ListBlock style={block.style} items={block.items} />;
    case 'divider':    return <DividerBlock />;
    case 'image':
      return <ImageBlock image={block.image} caption={block.caption} layout={block.layout} labels={mediaLabels} />;
    case 'gallery':    return <GalleryBlock images={block.images} caption={block.caption} labels={mediaLabels} />;
    case 'video':
      return (
        <VideoBlock
          source={block.source}
          title={block.title}
          caption={block.caption}
          duration={block.duration}
          playLabel={copy.playVideo(block.title)}
        />
      );
    case 'quote':      return <QuoteBlock text={block.text} attribution={block.attribution} role={block.role} />;
    case 'callout':
      return <CalloutBlock tone={block.tone} title={block.title} text={block.text} label={copy.callout[block.tone]} />;
    case 'stats':      return <StatsBlock items={block.items} note={block.note} />;
    case 'takeaways':  return <TakeawaysBlock items={block.items} title={copy.keyTakeaways} />;
    case 'table':      return <TableBlock caption={block.caption} columns={block.columns} rows={block.rows} />;
    case 'cta':
      return <CtaBlock audience={block.audience} title={block.title} text={block.text} label={block.label} />;
    default: {
      // Adding a block type without a renderer fails the type check here.
      const unhandled: never = block;
      return unhandled;
    }
  }
}

export default function ArticleBody({ blocks, locale }: { blocks: ArticleBlock[]; locale: Locale }) {
  return (
    <div className="an-body">
      {blocks.map((block, i) =>
        SELF_ANIMATED.has(block.type) ? (
          <div key={i} className={`an-block an-block--${block.type}`}>
            {renderBlock(block, locale)}
          </div>
        ) : (
          <motion.div
            key={i}
            className={`an-block an-block--${block.type}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderBlock(block, locale)}
          </motion.div>
        ),
      )}
    </div>
  );
}
