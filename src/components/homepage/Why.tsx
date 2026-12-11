'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';

const PILLARS = [
  {
    tone: 'pillar__icon--blue', icon: 'i-tag', title: 'Upfront rates',
    body: 'A fixed starting rate for every trade, shown before you book. Extra items are listed with prices for your approval.',
  },
  {
    tone: 'pillar__icon--green', icon: 'i-shield', title: 'Verified professionals',
    body: 'CNIC check, skill test and police certificate — plus a level earned only through completed jobs and real ratings.',
  },
  {
    tone: 'pillar__icon--yellow', icon: 'i-wallet', title: 'Pay after completion',
    body: 'Approve the finished work, then pay by cash, JazzCash, Easypaisa or bank transfer. Never in advance.',
  },
  {
    tone: 'pillar__icon--navy', icon: 'i-warranty', title: '30-day warranty',
    body: 'If the same problem comes back within 30 days, a worker returns and fixes it free. Claim it in the app.',
  },
] as const;

const COMPARE_ROWS = [
  { label: 'Price', kl: 'Fixed rate shown before booking', other: 'Quoted at the door, then haggled' },
  { label: 'Identity', kl: 'CNIC, skill check & police certificate', other: 'Unknown' },
  { label: 'Payment', kl: 'After the job, by cash or wallet', other: 'Advance often demanded' },
  { label: 'Extra work', kl: 'Itemised; starts only on your approval', other: 'Added verbally, billed later' },
  { label: 'Proof of work', kl: 'QR check-in, before/after photos, receipt', other: 'No record' },
  { label: 'If it fails again', kl: 'Free fix within 30 days', other: 'Pay again, or chase them' },
] as const;

function Pillar({ p, index }: { p: (typeof PILLARS)[number]; index: number }) {
  const ref = useReveal<HTMLDivElement>(index);
  return (
    <div className="pillar" data-reveal ref={ref}>
      <span className={`pillar__icon ${p.tone}`}><Icon id={p.icon} /></span>
      <div><h3>{p.title}</h3><p>{p.body}</p></div>
    </div>
  );
}

export default function Why() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const visualRef = useReveal<HTMLDivElement>(0);
  const copyRef = useReveal<HTMLDivElement>(0);
  const compareRef = useReveal<HTMLDivElement>(0);

  return (
    <section className="section" id="why" aria-labelledby="why-title">
      <div className="wrap" ref={scaleRef}>
        <div className="why">
          <div className="why__visual" data-reveal ref={visualRef}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home-interior-900.webp"
              srcSet="/images/home-interior-900.webp 900w, /images/home-interior-1800.webp 1800w"
              sizes="(max-width: 960px) 100vw, 560px"
              alt="Bright, well-kept modern living room"
              width={1800}
              height={949}
              loading="lazy"
            />
            <div className="ratecard" aria-label="Example of an itemised job in the app">
              <p className="ratecard__label">Job #KL-24817 · itemised</p>
              <div className="ratecard__line"><span>Ceiling fan installation</span><b>PKR 800</b></div>
              <div className="ratecard__line ratecard__line--new">
                <span>Extra: fan regulator replacement<small>Requested by worker · awaiting you</small></span><b>PKR 350</b>
              </div>
              <div className="ratecard__actions"><span className="mini mini--ghost">Decline</span><span className="mini mini--blue">Approve</span></div>
            </div>
          </div>

          <div className="why__copy">
            <div data-reveal ref={copyRef}>
              <p className="eyebrow">Why KarobarLink</p>
              <h2 id="why-title">Stop calling around and haggling. <span className="hl">Book it the right way.</span></h2>
            </div>
            <div className="pillars">
              {PILLARS.map((p, i) => <Pillar key={p.title} p={p} index={i} />)}
            </div>
          </div>
        </div>

        <div className="compare" data-reveal ref={compareRef}>
          <table>
            <caption className="sr-only">KarobarLink compared with hiring an unverified local contractor</caption>
            <thead>
              <tr>
                <th scope="col"></th>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <th scope="col" className="compare__kl"><img src="/kl-logo.png" alt="" width={22} height={19} /> KarobarLink</th>
                <th scope="col">Unverified local contractor</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td className="compare__kl"><svg className="yes"><use href="#i-check" /></svg>{row.kl}</td>
                  <td><svg className="no"><use href="#i-x" /></svg>{row.other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
