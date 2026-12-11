'use client';

import Link from 'next/link';
import { PlayCircle } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { formatArticleDate, pickLocale } from '@/lib/articles/locale';
import type { ArticleSummary } from '@/lib/articles/types';
import ArticleCover from './ArticleCover';

interface ArticleCardProps {
  article: ArticleSummary;
  /** `wide` lays out media beside the text on large screens */
  variant?: 'standard' | 'wide';
  priority?: boolean;
  className?: string;
}

export default function ArticleCard({
  article,
  variant = 'standard',
  priority = false,
  className = '',
}: ArticleCardProps) {
  const { language } = useLanguage();
  const copy = ARTICLENAMA_COPY[language];
  const { category } = article;

  return (
    <Link
      href={`/articlenama/${article.slug}`}
      className={`an-card an-card--${variant} ${className}`.trim()}
      style={{ '--cat-from': category.gradient.from, '--cat-to': category.gradient.to } as React.CSSProperties}
    >
      <div className="an-card__media">
        <ArticleCover
          cover={article.cover}
          category={category}
          sizes={
            variant === 'wide'
              ? '(min-width: 1024px) 460px, (min-width: 640px) 100vw, 100vw'
              : '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw'
          }
          priority={priority}
        />
        {article.hasVideo && (
          <span className="an-card__play">
            <PlayCircle size={18} aria-hidden="true" />
            {copy.format.video}
          </span>
        )}
      </div>

      <div className="an-card__body">
        <div className="an-card__eyebrow">
          <span className="an-card__category">{pickLocale(category.label, language)}</span>
          <span aria-hidden="true">·</span>
          <span>{copy.format[article.format]}</span>
        </div>
        <h3 className="an-card__title">{pickLocale(article.title, language)}</h3>
        <p className="an-card__dek">{pickLocale(article.dek, language)}</p>

        <div className="an-card__meta">
          <Avatar name={article.author.name} size="sm" tone={article.author.tone} />
          <span className="an-card__author">{article.author.name}</span>
          <span className="an-card__dot" aria-hidden="true" />
          <span className="tabular">{copy.minRead(pickLocale(article.readingMinutes, language))}</span>
          <span className="sr-only">{formatArticleDate(article.publishedAt, language)}</span>
        </div>
      </div>
    </Link>
  );
}
