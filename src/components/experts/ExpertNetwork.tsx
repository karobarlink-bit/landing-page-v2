'use client';

import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { domainStyle } from '@/lib/experts/domains';
import { experienceBands } from '@/lib/experts/experience';
import type { ExpertSummary } from '@/lib/experts/types';
import ExpertCard from './ExpertCard';
import SectionHead from './SectionHead';
import { ALL, useExpertFilter } from './useExpertFilter';

export default function ExpertNetwork({ experts }: { experts: ExpertSummary[] }) {
  const { domain, query, setDomain, setQuery, reset, domains, results, counts } = useExpertFilter(experts);

  const pills = [
    { id: ALL, label: 'All', from: '#0d47a1', to: '#082c63' },
    ...domains.map((id) => {
      const { short, from, to } = domainStyle(id);
      return { id, label: short, from, to };
    }),
  ];

  return (
    <section className="container-wide ex-section" aria-label="Expert network">
      <SectionHead
        overline="Expert network"
        title="Browse by experience"
        text="Years shown are minimums. Filter by field, or search for a skill, tool or city."
      />

      <div className="ex-filters">
        <label className="ex-search">
          <Search size={18} className="ex-search__icon" aria-hidden="true" />
          <span className="sr-only">Search experts</span>
          <input
            type="search"
            className="ex-search__input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “fiber” or “CCTV”"
            autoComplete="off"
          />
          {query && (
            <button type="button" className="ex-search__clear" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </label>

        <LayoutGroup id="ex-pills">
          <div className="ex-pills" role="group" aria-label="Filter by field">
            {pills.map((pill) => {
              const isActive = domain === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  className={`ex-pill${isActive ? ' is-active' : ''}`}
                  onClick={() => setDomain(pill.id)}
                  aria-pressed={isActive}
                >
                  {isActive && (
                    <motion.span
                      layoutId="ex-pill-active"
                      className="ex-pill__bg"
                      style={{ background: `linear-gradient(135deg, ${pill.from}, ${pill.to})` }}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span>{pill.label}</span>
                  <span className="ex-pill__count tabular">{counts[pill.id] ?? 0}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <p className="sr-only" role="status">
        {results.length} {results.length === 1 ? 'expert' : 'experts'} shown
      </p>

      {experienceBands(results).map((band) => (
        <div key={band.id} className="ex-band">
          <div className="ex-band__head">
            <h3 className="ex-band__title">{band.title}</h3>
            <span className="ex-band__note">{band.note}</span>
            <span className="ex-band__count tabular">
              {band.experts.length}
              <span className="sr-only"> {band.experts.length === 1 ? 'expert' : 'experts'}</span>
            </span>
          </div>
          <ul className="ex-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {band.experts.map((expert) => (
                <ExpertCard key={expert.id} expert={expert} />
              ))}
            </AnimatePresence>
          </ul>
        </div>
      ))}

      {results.length === 0 && (
        <div className="ex-empty">
          <p>No experts match that search yet.</p>
          <button type="button" className="btn-secondary btn-sm" onClick={reset}>
            Show everyone
          </button>
        </div>
      )}
    </section>
  );
}
