'use client';

import { useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { hasLocale, pickLocale } from '@/lib/articles/locale';
import type { ArticleSummary, ResolvedArticle } from '@/lib/articles/types';
import ArticleBody from '../blocks/ArticleBody';
import ArticleHeader from './ArticleHeader';
import ArticleToc from './ArticleToc';
import ArticleEnd from './ArticleEnd';
import MobileReaderBar from './MobileReaderBar';
import ReadingProgress from './ReadingProgress';
import ReadNext from './ReadNext';
import ShareButtons from './ShareButtons';

interface ArticleViewProps {
  article: ResolvedArticle;
  related: ArticleSummary[];
  newer: ArticleSummary | null;
  older: ArticleSummary | null;
}

export default function ArticleView({ article, related, newer, older }: ArticleViewProps) {
  const { language } = useLanguage();
  const copy = ARTICLENAMA_COPY[language];
  // Stable across language switches — the progress bar and bar track it.
  const bodyRef = useRef<HTMLDivElement>(null);

  // Fall back to English when this article has no Roman Urdu version.
  const isTranslated = hasLocale(article.content, language);
  const contentLocale = isTranslated ? language : 'en';
  const content = pickLocale(article.content, language);
  const htmlLang = contentLocale === 'ur' ? 'ur-Latn' : 'en';

  const toc = useMemo(
    () => content.blocks.flatMap((b) => (b.type === 'heading' ? [{ id: b.id, label: b.text }] : [])),
    [content],
  );
  const activeId = useScrollSpy(toc.map((item) => item.id), contentLocale);

  return (
    <article
      className="an-reader"
      style={{ '--cat-from': article.category.gradient.from, '--cat-to': article.category.gradient.to } as React.CSSProperties}
    >
      <ReadingProgress target={bodyRef} />

      {/* One grid for the whole article: header, cover and body share the
          main column; the contents and share rails sit beside the body. */}
      <div className={`container-wide an-reader__layout${toc.length ? '' : ' an-reader__layout--no-toc'}`}>
        {/* Keyed by language: switching swaps the content and fades the new one in.
            (No exit animation, so new headings exist as soon as the scroll-spy re-runs.) */}
        <motion.div
          key={`head-${contentLocale}`}
          className="an-reader__head"
          lang={htmlLang}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <ArticleHeader
            article={article}
            content={content}
            locale={language}
            contentLocale={contentLocale}
            isTranslated={isTranslated}
          />
        </motion.div>

        {toc.length > 0 && (
          <aside className="an-reader__rail an-reader__rail--toc">
            <ArticleToc items={toc} activeId={activeId} title={copy.reader.contents} layoutKey="rail" />
          </aside>
        )}

        <div ref={bodyRef} className="an-reader__main" lang={htmlLang}>
          <motion.div
            key={`body-${contentLocale}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <ArticleBody blocks={content.blocks} locale={contentLocale} />
          </motion.div>
          <ArticleEnd tags={article.tags} author={article.author} title={content.title} locale={language} />
        </div>

        <aside className="an-reader__rail an-reader__rail--share">
          <div className="an-reader__share-sticky">
            <p className="an-reader__share-label">{copy.reader.share}</p>
            <ShareButtons title={content.title} labels={copy.reader} layout="rail" />
          </div>
        </aside>
      </div>

      <ReadNext related={related} newer={newer} older={older} locale={language} />

      <MobileReaderBar
        target={bodyRef}
        title={content.title}
        toc={toc}
        activeId={activeId}
        labels={copy.reader}
      />
    </article>
  );
}
