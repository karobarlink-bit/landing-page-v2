'use client';

import { useState } from 'react';
import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { useBooking } from './BookingContext';
import { CONFIG, CITIES, LIVE_AREAS, waLink } from './data';

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

type SectorResult = { kind: 'yes'; city: string; area: string } | { kind: 'no'; raw: string } | null;

function SectorCheckForm() {
  const [area, setArea] = useState('');
  const [result, setResult] = useState<SectorResult>(null);
  const { openBooking } = useBooking();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = area.split(',')[0].trim();
    if (!raw) return;
    const q = norm(raw);
    const sm = raw.match(/^\s*([efghi])\s*-?\s*(\d{1,2})(?!\d)/i);
    const qSector = sm ? (sm[1] + sm[2]).toLowerCase() : null;
    let hit: { city: string; area: string } | null = null;
    for (const [city, areas] of Object.entries(LIVE_AREAS)) {
      for (const a of areas) {
        const n = norm(a);
        const isSector = /^[efghi]\d/.test(n);
        if (isSector ? qSector === n : !qSector && (q.includes(n) || (q.length > 3 && n.includes(q)))) {
          hit = { city, area: a };
          break;
        }
      }
      if (hit) break;
    }
    setResult(hit ? { kind: 'yes', city: hit.city, area: hit.area } : { kind: 'no', raw });
  };

  return (
    <form className="tool" aria-labelledby="sector-title" onSubmit={onSubmit}>
      <div className="tool__head">
        <span className="tool__icon"><Icon id="i-pin" /></span>
        <div><h3 id="sector-title">Are we in your sector?</h3><p>Islamabad and Rawalpindi areas</p></div>
      </div>
      <div className="tool__row">
        <input
          type="text"
          name="area"
          list="area-list"
          placeholder="e.g. G-13 or Bahria Town"
          aria-label="Your sector or area"
          autoComplete="off"
          required
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />
        <button className="btn btn--blue" type="submit">Check</button>
      </div>
      <p className={`tool__result${result ? (result.kind === 'yes' ? ' is-yes' : ' is-no') : ''}`} role="status" aria-live="polite">
        {result?.kind === 'yes' && (
          <>
            Yes — verified workers are active in <b>{result.area}, {CITIES[result.city].name}</b>.{' '}
            <button type="button" className="linkbtn" onClick={() => openBooking({ city: result.city })}>Book now →</button>
          </>
        )}
        {result?.kind === 'no' && (
          <>
            We&apos;re not in <b>{result.raw}</b> yet, but we&apos;re expanding sector by sector.{' '}
            <button type="button" className="linkbtn" onClick={() => openBooking({ city: 'islamabad' })}>Register for an alert →</button>
          </>
        )}
      </p>
    </form>
  );
}

function NotifyForm() {
  const [city, setCity] = useState('lahore');
  const [message, setMessage] = useState<{ name: string; url: string } | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = city === 'other' ? 'your city' : CITIES[city].name;
    const params = new URLSearchParams({ city, intent: 'launch_alert', utm_source: 'landing', utm_medium: 'notify' });
    const wa = waLink(`Assalam o Alaikum! Please notify me when KarobarLink launches in ${name}.`);
    const url = wa || `${CONFIG.links.book}?${params}`;
    setMessage({ name, url });
    window.open(url, '_blank', 'noopener');
  };

  return (
    <form className="tool tool--dark" aria-labelledby="notify-title" onSubmit={onSubmit}>
      <div className="tool__head">
        <span className="tool__icon"><Icon id="i-bell" /></span>
        <div><h3 id="notify-title">Not in a live city yet?</h3><p>Register free — you&apos;ll be first in line when we launch.</p></div>
      </div>
      <div className="tool__row">
        <select name="city" aria-label="Your city" value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="lahore">Lahore</option>
          <option value="karachi">Karachi</option>
          <option value="faisalabad">Faisalabad</option>
          <option value="peshawar">Peshawar</option>
          <option value="multan">Multan</option>
          <option value="sialkot">Sialkot</option>
          <option value="other">Another city</option>
        </select>
        <button className="btn btn--primary" type="submit">Notify me</button>
      </div>
      <p className="tool__result" role="status" aria-live="polite">
        {message && (
          <>
            Great — register free and we&apos;ll notify you the day we launch in <b>{message.name}</b>.{' '}
            <a className="linkbtn" href={message.url} target="_blank" rel="noopener">Continue →</a>
          </>
        )}
      </p>
    </form>
  );
}

export default function Cities() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const headRef = useReveal<HTMLDivElement>(0);
  const bigRefs = [useReveal<HTMLDivElement>(0), useReveal<HTMLDivElement>(1), useReveal<HTMLDivElement>(2), useReveal<HTMLDivElement>(3)];
  const miniRef = useReveal<HTMLDivElement>(0);
  const toolsRef = useReveal<HTMLDivElement>(0);

  return (
    <section className="section" id="areas" aria-labelledby="cities-title">
      <span id="cities" className="anchor-alias" aria-hidden="true" />
      <div className="wrap" ref={scaleRef}>
        <div className="split-head" data-reveal ref={headRef}>
          <div>
            <p className="eyebrow">Nationwide rollout</p>
            <h2 id="cities-title">Built for all of Pakistan. <span className="hl">Live in the twin cities today.</span></h2>
          </div>
          <p className="lead">We launch city by city with a fully verified bench of workers, so service quality is there from day one. Islamabad and Rawalpindi are live; Lahore and Karachi are next.</p>
        </div>

        <div className="cities">
          <article className="city city--lg" data-reveal ref={bigRefs[0]}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/city-islamabad-600.webp"
              srcSet="/images/city-islamabad-600.webp 600w, /images/city-islamabad-1200.webp 1200w"
              sizes="(max-width: 700px) 100vw, 50vw"
              alt="Faisal Mosque in Islamabad with the Margalla Hills behind it"
              width={1200}
              height={800}
              loading="lazy"
            />
            <div className="city__body">
              <span className="status status--live"><span className="live-dot live-dot--sm" /> Live now</span>
              <h3>Islamabad</h3>
              <p>13 sectors covered, including G-9 to G-15, F-10, F-11, E-11, I-8 and I-10.</p>
            </div>
          </article>
          <article className="city city--lg" data-reveal ref={bigRefs[1]}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/city-rawalpindi-600.webp"
              srcSet="/images/city-rawalpindi-600.webp 600w, /images/city-rawalpindi-1000.webp 1000w"
              sizes="(max-width: 700px) 100vw, 50vw"
              alt="Street scene in old Rawalpindi with a minaret rising above the buildings"
              width={1000}
              height={1500}
              loading="lazy"
            />
            <div className="city__body">
              <span className="status status--live"><span className="live-dot live-dot--sm" /> Live now</span>
              <h3>Rawalpindi</h3>
              <p>DHA, Bahria Town, Saddar, Satellite Town, Chaklala, Westridge and Gulraiz.</p>
            </div>
          </article>
          <article className="city" data-reveal ref={bigRefs[2]}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/city-lahore-600.webp"
              srcSet="/images/city-lahore-600.webp 600w, /images/city-lahore-1200.webp 1200w"
              sizes="(max-width: 700px) 100vw, 25vw"
              alt="Badshahi Mosque in Lahore under a clear sky"
              width={1200}
              height={795}
              loading="lazy"
            />
            <div className="city__body"><span className="status status--next">Launching next</span><h3>Lahore</h3></div>
          </article>
          <article className="city" data-reveal ref={bigRefs[3]}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/city-karachi-600.webp"
              srcSet="/images/city-karachi-600.webp 600w, /images/city-karachi-1000.webp 1000w"
              sizes="(max-width: 700px) 100vw, 25vw"
              alt="Mazar-e-Quaid mausoleum in Karachi against a blue sky"
              width={1000}
              height={1333}
              loading="lazy"
            />
            <div className="city__body"><span className="status status--next">Launching next</span><h3>Karachi</h3></div>
          </article>
          <div className="city-mini" data-reveal ref={miniRef}>
            <div className="city-mini__item"><Icon id="i-pin" /><b>Faisalabad</b><span>Coming soon</span></div>
            <div className="city-mini__item"><Icon id="i-pin" /><b>Peshawar</b><span>Coming soon</span></div>
            <div className="city-mini__item"><Icon id="i-pin" /><b>Multan</b><span>Coming soon</span></div>
            <div className="city-mini__item"><Icon id="i-pin" /><b>Sialkot</b><span>Coming soon</span></div>
          </div>
        </div>

        <div className="citytools" data-reveal ref={toolsRef}>
          <SectorCheckForm />
          <NotifyForm />
        </div>
      </div>
    </section>
  );
}
