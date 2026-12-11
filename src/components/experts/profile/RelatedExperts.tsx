'use client';

import type { ExpertSummary } from '@/lib/experts/types';
import ExpertCard from '../ExpertCard';
import SectionHead from '../SectionHead';

export default function RelatedExperts({ experts }: { experts: ExpertSummary[] }) {
  return (
    <section className="container-wide ex-section">
      <SectionHead overline="Keep exploring" title="More from the network" text="Meet a few other experts." />
      <ul className="ex-grid">
        {experts.map((expert) => (
          <ExpertCard key={expert.id} expert={expert} />
        ))}
      </ul>
    </section>
  );
}
