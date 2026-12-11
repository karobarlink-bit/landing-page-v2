'use client';

import { useState } from 'react';
import {
  Zap, Droplets, Snowflake, Camera, Hammer, Paintbrush,
  HardHat, Flame, WashingMachine, Sun, Sparkles, Bug,
  Lock, Thermometer, Wrench, ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Card from '@/components/ui/Card';
import { SERVICES, TRADE_GRADIENTS, TRADE_WORKER_COUNTS } from '@/lib/data';

// ── Icon registry ─────────────────────────────────────────────
const ICON_MAP: Record<string, LucideIcon> = {
  Zap, Droplets, Snowflake, Camera, Hammer, Paintbrush,
  HardHat, Flame, WashingMachine, Sun, Sparkles, Bug,
  Lock, Thermometer, Wrench,
};

const INITIAL_VISIBLE = 6;

export default function TradeCategoriesSection() {
  const [expanded, setExpanded] = useState(false);

  const visibleServices = expanded
    ? SERVICES
    : SERVICES.slice(0, INITIAL_VISIBLE);

  return (
    <section id="trades" className="landing-section">
      <div className="container-wide">
        {/* Section header */}
        <div className="trade-head">
          <div>
            <div className="section-overline">Trades</div>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Real skills, real work
            </h2>
          </div>

          <button
            type="button"
            className="see-all-trades"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            {expanded
              ? 'Show fewer categories'
              : `See all ${SERVICES.length} categories`}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Trade grid */}
        <div className="trade-grid">
          {visibleServices.map((service) => {
            const Icon   = ICON_MAP[service.icon] ?? Wrench;
            const colors = TRADE_GRADIENTS[service.id] ?? { from: '#0D47A1', to: '#082C63' };
            const count  = TRADE_WORKER_COUNTS[service.id] ?? 52;

            return (
              <Card
                as="button"
                key={service.id}
                className="trade-card"
                style={
                  {
                    '--trade-from': colors.from,
                    '--trade-to':   colors.to,
                  } as React.CSSProperties
                }
                onClick={() =>
                  window.location.assign(`/find-worker?trade=${service.id}`)
                }
                aria-label={`Browse ${service.label} workers`}
              >
                <span className="trade-card__icon">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3>{service.label}</h3>
                <p>
                  <strong>{count}</strong> workers nearby
                </p>
                <span className="trade-card__divider" />
                <span className="trade-card__link">
                  View workers <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
