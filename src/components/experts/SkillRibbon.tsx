import { Sparkle } from 'lucide-react';
import type { ExpertSummary } from '@/lib/experts/types';

const PER_ROW = 14;

/** Specialisations taken in turns across experts, so a row mixes fields. */
function specialisations(experts: ExpertSummary[]): string[] {
  const seen = new Map<string, string>();
  for (let turn = 0; turn < 3; turn++) {
    for (const expert of experts) {
      const item = expert.specialisations[turn];
      if (item && !seen.has(item.toLowerCase())) seen.set(item.toLowerCase(), item);
    }
  }
  return Array.from(seen.values()).slice(0, PER_ROW * 2);
}

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // The list is repeated so the loop has no seam; screen readers get one copy.
  return (
    <div className={`ex-ribbon__row${reverse ? ' ex-ribbon__row--reverse' : ''}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} className="ex-ribbon__list" aria-hidden={copy === 1 || undefined}>
          {items.map((item) => (
            <li key={item}>
              {item}
              <Sparkle size={14} aria-hidden="true" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** Two bands of specialisations drifting in opposite directions. */
export default function SkillRibbon({ experts }: { experts: ExpertSummary[] }) {
  const items = specialisations(experts);
  if (items.length < 8) return null;
  const half = Math.ceil(items.length / 2);

  return (
    <section className="ex-ribbon" data-motion aria-label="Specialisations in the network">
      <Row items={items.slice(0, half)} />
      <Row items={items.slice(half)} reverse />
    </section>
  );
}
