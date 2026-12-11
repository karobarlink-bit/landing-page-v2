'use client';

import { Wrench, Home, ArrowRight, Zap, Star } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card   from '@/components/ui/Card';
import Badge  from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import { APP_ROUTES } from '@/lib/appRoutes';

// ── Mockup data (static, no API) ─────────────────────────────
const JOB_CARD = {
  badge:     { label: 'Live job', variant: 'yellow' as const, live: true },
  duration:  '60 min',
  title:     'Ceiling Fan Installation',
  location:  'DHA Phase 5, Karachi',
  price:     'PKR 800',
} as const;

const WORKER_CARD = {
  name:      'Hamza Iqbal',
  trade:     'Electrician · 1.8 km away',
  badge:     { label: 'Platinum', variant: 'gold' as const },
  rating:    4.9,
  stars:     5,
} as const;

const STATS_CARD = {
  badge:     { label: 'Worker earnings', variant: 'green' as const },
  amount:    'PKR 28,500',
  subtitle:  'This week from 6 completed jobs.',
} as const;

export default function HeroSection() {
  return (
    <section className="landing-hero">
      <div className="container-wide landing-hero__grid">

        {/* ── Left copy column ── */}
        <div className="landing-hero__copy">
          <span
            className="prelaunch-pill stagger-in"
            style={{ animationDelay: '80ms' }}
          >
            <span className="prelaunch-dot" aria-hidden="true" />
            Pre-launch · Pakistan
          </span>

          <h1
            className="hero-title"
            aria-label="Apna hunar, apna karobar."
          >
            <span className="stagger-in" style={{ animationDelay: '160ms' }}>
              Apna hunar,
            </span>
            <span className="stagger-in" style={{ animationDelay: '240ms' }}>
              apna karobar.
            </span>
          </h1>

          <p
            className="hero-subhead stagger-in"
            style={{ animationDelay: '320ms' }}
          >
            Pakistan's skill-to-income platform. Verified workers, fixed prices,
            no haggling. Built for Karachi, Lahore, Islamabad and Rawalpindi.
          </p>

          <div
            className="hero-actions stagger-in"
            style={{ animationDelay: '400ms' }}
          >
            <Button
              variant="primary"
              icon={Wrench}
              fullWidth
              onClick={() => window.location.assign(APP_ROUTES.registerCandidate)}
            >
              I'm a Worker
            </Button>

            <Button
              variant="secondary"
              icon={Home}
              fullWidth
              onClick={() => window.location.assign(APP_ROUTES.registerClient)}
            >
              I need a Service
            </Button>

            <button
              type="button"
              className="business-link"
              onClick={() => window.location.assign(APP_ROUTES.registerBusiness)}
            >
              Running a business or agency?
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ── Right mockup column ── */}
        <div className="mockup-zone" aria-label="KarobarLink app preview" aria-hidden="true">

          {/* Job card */}
          <Card className="mock-card mock-card--job">
            <div className="mock-card__row">
              <Badge variant={JOB_CARD.badge.variant} live={JOB_CARD.badge.live}>
                {JOB_CARD.badge.label}
              </Badge>
              <span
                className="tabular"
                style={{ color: 'var(--ink-3)', fontWeight: 800 }}
              >
                {JOB_CARD.duration}
              </span>
            </div>
            <h3 style={{ marginTop: '22px' }}>{JOB_CARD.title}</h3>
            <p style={{ color: 'var(--ink-2)' }}>{JOB_CARD.location}</p>
            <div className="mock-card__row" style={{ marginTop: '20px' }}>
              <span className="mock-price">{JOB_CARD.price}</span>
              <Zap size={24} style={{ color: 'var(--kb-yellow)' }} aria-hidden="true" />
            </div>
          </Card>

          {/* Worker card */}
          <Card className="mock-card mock-card--worker">
            <div className="mock-card__row">
              <Avatar name={WORKER_CARD.name} size="lg" tone="gold" />
              <Badge variant={WORKER_CARD.badge.variant}>
                {WORKER_CARD.badge.label}
              </Badge>
            </div>
            <h3 style={{ marginTop: '18px' }}>{WORKER_CARD.name}</h3>
            <p style={{ color: 'var(--ink-2)' }}>{WORKER_CARD.trade}</p>
            <div className="rating-row">
              {Array.from({ length: WORKER_CARD.stars }).map((_, i) => (
                <Star key={i} size={14} aria-hidden="true" />
              ))}
              <strong style={{ color: 'var(--ink-1)', marginLeft: '6px' }}>
                {WORKER_CARD.rating}
              </strong>
            </div>
          </Card>

          {/* Earnings stats card */}
          <Card className="mock-card mock-card--stats">
            <Badge variant={STATS_CARD.badge.variant}>
              {STATS_CARD.badge.label}
            </Badge>
            <div
              className="tabular"
              style={{
                marginTop: '18px',
                color: 'var(--kb-green)',
                fontSize: '56px',
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              {STATS_CARD.amount}
            </div>
            <p style={{ color: 'var(--ink-2)', marginTop: '10px', marginBottom: 0 }}>
              {STATS_CARD.subtitle}
            </p>
            <div className="mini-meter" aria-hidden="true">
              <span /><span /><span />
            </div>
          </Card>
        </div>

      </div>
    </section>
  );
}
