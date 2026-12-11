'use client';

import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
} from 'react';
import type { ReactNode } from 'react';
import { Icon } from './IconSprite';
import { CONFIG, SERVICES, CITIES, LIVE_AREAS, pkr, waLink } from './data';

interface OpenBookingOptions {
  service?: string;
  city?: string;
}

interface BookingContextValue {
  openBooking: (opts?: OpenBookingOptions) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}

const WHEN_OPTIONS = ['Today', 'Tomorrow', 'This week'] as const;
const STEPS = [
  { n: 1, label: 'Service' },
  { n: 2, label: 'Where & when' },
  { n: 3, label: 'Review' },
] as const;
type Step = (typeof STEPS)[number]['n'];

export default function BookingProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstServiceRef = useRef<HTMLInputElement>(null);
  const firstStep2Ref = useRef<HTMLSelectElement>(null);
  const continueRef = useRef<HTMLAnchorElement>(null);

  const [step, setStep] = useState<Step>(1);
  const [service, setService] = useState('electrician');
  const [city, setCity] = useState('islamabad');
  const [area, setArea] = useState('');
  const [when, setWhen] = useState<(typeof WHEN_OPTIONS)[number]>('Today');

  const focusStep = useCallback((s: Step) => {
    requestAnimationFrame(() => {
      if (s === 1) firstServiceRef.current?.focus({ preventScroll: true });
      else if (s === 2) firstStep2Ref.current?.focus({ preventScroll: true });
      else continueRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const goTo = useCallback((s: Step) => {
    setStep(s);
    focusStep(s);
  }, [focusStep]);

  const openBooking = useCallback((opts: OpenBookingOptions = {}) => {
    setService(opts.service || 'electrician');
    if (opts.city && CITIES[opts.city]) setCity(opts.city);
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') {
      // A service passed in (e.g. a service-card "Book" click) means the
      // customer has already told us what they need — skip straight to
      // where & when instead of making them re-pick it.
      const startStep: Step = opts.service ? 2 : 1;
      setStep(startStep);
      dialog.showModal();
      document.body.classList.add('no-scroll');
      focusStep(startStep);
    } else {
      window.open(CONFIG.links.book, '_blank', 'noopener');
    }
  }, [focusStep]);

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => document.body.classList.remove('no-scroll');
    const onClick = (e: MouseEvent) => { if (e.target === dialog) dialog.close(); };
    dialog.addEventListener('close', onClose);
    dialog.addEventListener('click', onClick);
    return () => {
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('click', onClick);
    };
  }, []);

  // Area autocomplete: typing an Islamabad/Rawalpindi area snaps the city.
  const onAreaChange = (value: string) => {
    setArea(value);
    const m = value.match(/,\s*(Islamabad|Rawalpindi)$/i);
    if (m) setCity(m[1].toLowerCase());
  };

  const svc = SERVICES[service] ?? SERVICES.electrician;
  const cty = CITIES[city] ?? CITIES.islamabad;

  const bookHref = useMemo(() => {
    const params = new URLSearchParams({ service, city, utm_source: 'landing', utm_medium: 'booking_sheet' });
    return `${CONFIG.links.book}?${params}`;
  }, [service, city]);

  const waUrl = useMemo(() => {
    const msg = `Assalam o Alaikum! I'd like to book: ${svc.name}\nCity: ${cty.name}${area ? `\nArea: ${area}` : ''}\nWhen: ${when}`;
    return waLink(msg);
  }, [svc, cty, area, when]);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  const areaOptions: string[] = [];
  Object.entries(LIVE_AREAS).forEach(([cityKey, areas]) =>
    areas.forEach((a) => areaOptions.push(`${a}, ${CITIES[cityKey].name}`))
  );

  const headings: Record<Step, string> = {
    1: 'What do you need?',
    2: 'Where and when?',
    3: 'Review your booking',
  };

  return (
    <BookingContext.Provider value={value}>
      {children}

      <datalist id="area-list">
        {areaOptions.map((o) => <option key={o} value={o} />)}
      </datalist>

      <dialog className="sheet" id="booking" aria-labelledby="booking-title" ref={dialogRef}>
        <div className="sheet__inner">
          <div className="sheet__head">
            <div>
              <p className="eyebrow">Book a service</p>
              <h2 id="booking-title">{headings[step]}</h2>
            </div>
            <div className="sheet__head-actions">
              <ol className="sheet__dots" aria-label={`Step ${step} of ${STEPS.length}`}>
                {STEPS.map((s) => (
                  <li key={s.n} className={s.n === step ? 'is-current' : s.n < step ? 'is-done' : ''} />
                ))}
              </ol>
              <button className="sheet__close" type="button" aria-label="Close" onClick={close}>
                <Icon id="i-x" />
              </button>
            </div>
          </div>

          <p className="sheet__booking-for">Booking for <b>{svc.name}</b> in <b>{area || cty.name}</b></p>

          {step === 1 && (
            <>
              <fieldset className="sheet__group">
                <legend>Service</legend>
                <div className="sheet__services" id="sheet-services">
                  {Object.entries(SERVICES).map(([key, s], i) => (
                    <label className="svcpick" key={key}>
                      <input
                        ref={i === 0 ? firstServiceRef : undefined}
                        type="radio"
                        name="service"
                        value={key}
                        checked={service === key}
                        onChange={() => setService(key)}
                      />
                      <span>
                        {s.name}
                        <small>{s.from ? `from ${pkr(s.from)}` : 'quoted in app'}</small>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="sheet__nav">
                <button type="button" className="btn btn--blue btn--icon" onClick={() => goTo(2)}>
                  Continue <span className="btn__dot"><Icon id="i-arrow" /></span>
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="sheet__two">
                <label className="sheet__field">
                  <span>City</span>
                  <select ref={firstStep2Ref} id="sheet-city" value={city} onChange={(e) => setCity(e.target.value)}>
                    {Object.entries(CITIES).filter(([, c]) => c.live).map(([key, c]) => (
                      <option key={key} value={key}>{c.name}</option>
                    ))}
                  </select>
                </label>
                <label className="sheet__field">
                  <span>Sector / area</span>
                  <input
                    id="sheet-area"
                    list="area-list"
                    placeholder="e.g. G-13/2"
                    autoComplete="off"
                    value={area}
                    onChange={(e) => onAreaChange(e.target.value)}
                  />
                </label>
              </div>

              <fieldset className="sheet__group">
                <legend>When</legend>
                <div className="sheet__when">
                  {WHEN_OPTIONS.map((opt) => (
                    <label key={opt}>
                      <input
                        type="radio"
                        name="when"
                        value={opt}
                        checked={when === opt}
                        onChange={() => setWhen(opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="sheet__nav">
                <button type="button" className="btn btn--ghost-dark" onClick={() => goTo(1)}>
                  Back
                </button>
                <button type="button" className="btn btn--blue btn--icon" onClick={() => goTo(3)}>
                  Continue <span className="btn__dot"><Icon id="i-arrow" /></span>
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className={`sheet__summary${!cty.live ? ' sheet__summary--soon' : ''}`} id="sheet-summary" role="status" aria-live="polite">
                {cty.live ? (
                  <div className="sheet__summary-row">
                    <span className="sheet__when">{when}</span>
                    <div className="sheet__price-block">
                      <span className="sheet__price-label">
                        {svc.from ? 'Fixed rate from' : 'Rate confirmed in the app'}
                      </span>
                      {svc.from && <div className="sheet__price-big">{pkr(svc.from)}</div>}
                      {svc.time && <span className="sheet__price-time">{svc.time}</span>}
                    </div>
                  </div>
                ) : (
                  <>
                    <div><b>{cty.name}</b> is {cty.wave?.toLowerCase()}.</div>
                    <div className="sheet__price">Register now and you&apos;ll be among the first to book when we go live.</div>
                  </>
                )}
                <p className="sheet__fine"><Icon id="i-shield" /> No payment now. You pay only after the job is done.</p>
              </div>

              <div className="sheet__actions">
                <button type="button" className="btn btn--ghost-dark" onClick={() => goTo(2)}>
                  Back
                </button>
                <a className="btn btn--primary btn--icon" id="sheet-go" href={bookHref} target="_blank" rel="noopener" ref={continueRef}>
                  {cty.live ? 'Continue booking' : `Get early access in ${cty.name}`} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
                </a>
                {waUrl && (
                  <a className="btn btn--wa" id="sheet-wa" href={waUrl} target="_blank" rel="noopener">
                    <Icon id="i-whatsapp" /> Book on WhatsApp
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </dialog>
    </BookingContext.Provider>
  );
}
