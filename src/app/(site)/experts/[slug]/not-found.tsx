import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ExpertNotFound() {
  return (
    <div className="container ex-missing">
      <div className="section-overline">Expert Network</div>
      <h1 className="ex-missing__title">This profile isn&rsquo;t available.</h1>
      <p className="ex-missing__text">It may have been renamed or taken down.</p>
      <Link href="/experts" className="btn-primary">
        <ArrowLeft size={18} aria-hidden="true" />
        Meet all our experts
      </Link>
    </div>
  );
}
