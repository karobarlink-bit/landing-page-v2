'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { useBooking } from './BookingContext';
import { CONFIG } from './data';

function Step({ index, children }: { index: number; children: React.ReactNode }) {
  const ref = useReveal<HTMLLIElement>(index);
  return <li className="step" data-reveal ref={ref}>{children}</li>;
}

export default function HowItWorks() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const headRef = useReveal<HTMLDivElement>(0);
  const ctaRef = useReveal<HTMLDivElement>(0);
  const { openBooking } = useBooking();

  return (
    <section className="section section--tint" id="how" aria-labelledby="how-title">
      <div className="wrap" ref={scaleRef}>
        <div className="center-head" data-reveal ref={headRef}>
          <p className="eyebrow">How it works</p>
          <h2 id="how-title">Three steps. No surprises.</h2>
          <p className="lead">From booking to warranty, every step is recorded in the app — so you always know who is coming, what it costs and what was done.</p>
        </div>

        <ol className="steps">
          <Step index={0}>
            <div className="step__ui">
              <div className="ui ui--book">
                <p className="ui__label">What do you need?</p>
                <div className="ui__chips">
                  <span className="ui__chip is-on"><Icon id="i-snow" />AC service</span>
                  <span className="ui__chip"><Icon id="i-bolt" />Electrician</span>
                  <span className="ui__chip"><Icon id="i-drop" />Plumber</span>
                </div>
                <div className="ui__row"><span><Icon id="i-pin" /> G-11/3, Islamabad</span><span><Icon id="i-clock" /> Today, 4–6 pm</span></div>
                <div className="ui__total"><span>Fixed starting rate</span><b>PKR 2,500</b></div>
              </div>
            </div>
            <span className="step__num">01</span>
            <h3>Book and see the price</h3>
            <p>Pick a service, your area and a time slot. The rate is on screen before you confirm.</p>
          </Step>
          <Step index={1}>
            <div className="step__ui">
              <div className="ui ui--checkin">
                <div className="ui__pro"><span className="avatar avatar--blue">ZM</span><div><b>Zubair M.</b><small>AC Technician · Level 4</small></div></div>
                <ul className="ui__checks">
                  <li><Icon id="i-check" />CNIC verified</li>
                  <li><Icon id="i-check" />Skill test passed</li>
                  <li><Icon id="i-check" />Police certificate</li>
                </ul>
                <div className="ui__qr"><Icon id="i-qr" /><span>Checked in via QR<b>4:12 pm</b></span></div>
              </div>
            </div>
            <span className="step__num">02</span>
            <h3>A verified worker checks in</h3>
            <p>See their name, level and rating in advance. They scan your QR code on arrival, so you know exactly who came and when.</p>
          </Step>
          <Step index={2}>
            <div className="step__ui">
              <div className="ui ui--done">
                <div className="ui__photos"><span><Icon id="i-camera-photo" />Before</span><span><Icon id="i-camera-photo" />After</span></div>
                <div className="ui__code"><span>Your completion code</span><b>4 8 1 7</b></div>
                <div className="ui__warranty"><Icon id="i-shield" /><span>Warranty active · 30 days</span></div>
              </div>
            </div>
            <span className="step__num">03</span>
            <h3>Approve, pay, stay covered</h3>
            <p>Check the before-and-after photos, share your completion code and pay. Your 30-day warranty starts right away.</p>
          </Step>
        </ol>

        <div className="center-cta" data-reveal ref={ctaRef}>
          <a
            className="btn btn--blue btn--icon"
            href={CONFIG.links.book}
            onClick={(e) => { e.preventDefault(); openBooking(); }}
          >
            Book your first job <span className="btn__dot"><Icon id="i-arrow" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
