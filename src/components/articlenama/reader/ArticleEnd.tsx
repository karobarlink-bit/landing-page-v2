'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { Hash } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { pickLocale } from '@/lib/articles/locale';
import type { Author, Locale } from '@/lib/articles/types';
import ShareButtons from './ShareButtons';

interface ArticleEndProps {
  tags: string[];
  author: Author;
  title: string;
  locale: Locale;
}

const rise = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { type: 'spring' as const, stiffness: 120, damping: 18 },
};

/** Tags, share prompt and author card after the last block. */
export default function ArticleEnd({ tags, author, title, locale }: ArticleEndProps) {
  const copy = ARTICLENAMA_COPY[locale];

  return (
    <footer className="an-end">
      {tags.length > 0 && (
        <motion.div className="an-end__tags" {...rise}>
          <p className="an-end__label">{copy.reader.tags}</p>
          <div className="an-end__chips">
            {tags.map((tag) => (
              <Link key={tag} href={`/articlenama?q=${encodeURIComponent(tag)}`} className="an-tag">
                <Hash size={13} aria-hidden="true" />
                {tag}
              </Link>
            ))}
          </div>
        </motion.div>
      )}

      <motion.div className="an-end__share" {...rise}>
        <div>
          <p className="an-end__share-title">{copy.reader.foundUseful}</p>
          <p className="an-end__share-text">{copy.reader.foundUsefulText}</p>
        </div>
        <ShareButtons title={title} labels={copy.reader} layout="row" />
      </motion.div>

      <motion.div className="an-author" {...rise}>
        <Avatar name={author.name} size="lg" tone={author.tone} />
        <div>
          <p className="an-end__label">{copy.reader.aboutAuthor}</p>
          <p className="an-author__name">{author.name}</p>
          <p className="an-author__role">{pickLocale(author.role, locale)}</p>
          <p className="an-author__bio">{pickLocale(author.bio, locale)}</p>
        </div>
      </motion.div>
    </footer>
  );
}
