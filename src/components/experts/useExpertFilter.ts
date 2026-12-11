'use client';

import { stegaClean } from 'next-sanity';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ExpertSummary } from '@/lib/experts/types';

const DOMAIN_PARAM = 'domain';
const QUERY_PARAM = 'q';

export const ALL = 'all';

/**
 * Domain and search state for the expert network, kept in the URL so a
 * filtered view survives the back button and can be shared.
 */
export function useExpertFilter(experts: ExpertSummary[]) {
  const [domain, setDomain] = useState<string>(ALL);
  const [query, setQuery] = useState('');
  const [restored, setRestored] = useState(false);

  /** Domains present, in the order they first appear. */
  const domains = useMemo(() => Array.from(new Set(experts.map((e) => e.domain))), [experts]);

  // Restore from the URL once on load…
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlDomain = params.get(DOMAIN_PARAM);
    if (urlDomain && domains.includes(urlDomain)) setDomain(urlDomain);
    setQuery(params.get(QUERY_PARAM) ?? '');
    setRestored(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // …then keep the URL up to date.
  useEffect(() => {
    if (!restored) return;
    const url = new URL(window.location.href);
    if (domain === ALL) url.searchParams.delete(DOMAIN_PARAM);
    else url.searchParams.set(DOMAIN_PARAM, domain);
    if (query.trim()) url.searchParams.set(QUERY_PARAM, query.trim());
    else url.searchParams.delete(QUERY_PARAM);
    window.history.replaceState(window.history.state, '', url);
  }, [domain, query, restored]);

  const index = useMemo(
    () =>
      experts.map((expert) => ({
        expert,
        text: [expert.name, expert.headline, expert.domain, expert.city, ...expert.specialisations, ...expert.skills, ...expert.tools]
          .filter(Boolean)
          .map((part) => stegaClean(part))
          .join(' ')
          .toLowerCase(),
      })),
    [experts],
  );

  const results = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    return index
      .filter(({ expert }) => domain === ALL || expert.domain === domain)
      .filter(({ text }) => tokens.every((token) => text.includes(token)))
      .map(({ expert }) => expert);
  }, [index, domain, query]);

  const counts = useMemo(() => {
    const byDomain: Record<string, number> = { [ALL]: experts.length };
    for (const expert of experts) byDomain[expert.domain] = (byDomain[expert.domain] ?? 0) + 1;
    return byDomain;
  }, [experts]);

  const reset = useCallback(() => {
    setDomain(ALL);
    setQuery('');
  }, []);

  return { domain, query, setDomain, setQuery, reset, domains, results, counts };
}
