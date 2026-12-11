import Link from 'next/link';
import { ArrowLeft, FileQuestion } from 'lucide-react';

export default function ArticleNotFound() {
  return (
    <div className="container an-missing">
      <span className="an-missing__icon" aria-hidden="true">
        <FileQuestion size={32} />
      </span>
      <div className="section-overline">Articlenama</div>
      <h1 className="an-missing__title">This article has moved or doesn&rsquo;t exist.</h1>
      <p className="an-missing__text">
        It may have been renamed or taken down. The latest stories and guides are one click away.
      </p>
      <Link href="/articlenama" className="btn-primary">
        <ArrowLeft size={18} aria-hidden="true" />
        Browse all articles
      </Link>
    </div>
  );
}
