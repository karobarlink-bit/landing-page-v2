'use client';

import { Icon } from '@/components/homepage/IconSprite';
import { useT } from '@/components/homepage/i18n';
import { CONFIG, waLink } from '@/components/homepage/data';

export default function SplitBand() {
  const t = useT();
  const wa = waLink(t({ en: 'Assalam o Alaikum, I want to book a home service.', ur: 'Assalam o Alaikum, mujhe ghar ki service book karni hai.' }));
  return (
    <section className="v4-split" aria-label={t({ en: 'Homes and workers', ur: 'Ghar aur workers' })}>
      <div className="v4-split__half v4-split__half--navy" id="homes">
        <div className="v4-split__inner">
          <p className="v4-eyebrow v4-eyebrow--light">{t({ en: 'For homes', ur: 'Gharon ke liye' })}</p>
          <h2>{t({ en: 'Stop chasing unverified technicians.', ur: 'Anjaan kaarigaron ke peeche bhaagna band.' })}</h2>
          <p>{t({
            en: 'Book vetted plumbers, electricians and AC specialists across Islamabad and Rawalpindi. Track arrival, manage bookings and rebook trusted pros in one place.',
            ur: 'Islamabad aur Rawalpindi mein vetted plumber, electrician aur AC specialist book karein. Aamad track karein, bookings sambhalein aur pasandeeda kaarigar dobara bulayein, sab aik jagah.',
          })}</p>
          <div className="v4-split__ctas">
            <a className="btn btn--primary btn--lg btn--icon" href={CONFIG.links.app} target="_blank" rel="noopener">
              {t({ en: 'Get the App', ur: 'App hasil karein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
            </a>
            <a className="v4-link v4-link--light" href={wa} target="_blank" rel="noopener">
              <Icon id="i-whatsapp" /> {t({ en: 'Book via WhatsApp', ur: 'WhatsApp par book karein' })}
            </a>
          </div>
          <p className="v4-sublabel v4-sublabel--light"><Icon id="i-phone" /> {t({ en: 'Instant web access — no store download required', ur: 'Foran web par — store se download ki zaroorat nahi' })}</p>
        </div>
      </div>

      <div className="v4-split__half v4-split__half--light" id="workers">
        <div className="v4-split__inner">
          <p className="v4-eyebrow">{t({ en: 'For youth & skilled workers', ur: 'Naujawan aur hunarmand workers' })}</p>
          <h2>{t({ en: 'Turn technical skills into a real career.', ur: 'Apne hunar ko asal career banayein.' })}</h2>
          <p>{t({
            en: 'No middlemen taking half your earnings. Get hands-on training, steady commercial and residential jobs, digital work history and a clear path to grow.',
            ur: 'Koi beech ka banda aadhi kamai nahi le jayega. Hands-on training, commercial aur gharelu kaam ka pakka silsila, digital work record aur aage barhne ka saaf raasta.',
          })}</p>
          <ul className="v4-ladder">
            <li>{t({ en: 'Helper', ur: 'Helper' })}</li>
            <li>{t({ en: 'Technician', ur: 'Technician' })}</li>
            <li>{t({ en: 'Senior', ur: 'Senior' })}</li>
            <li>{t({ en: 'Team lead', ur: 'Team lead' })}</li>
          </ul>
          <div className="v4-split__ctas">
            <a className="btn btn--navy btn--lg btn--icon" href={CONFIG.links.worker} target="_blank" rel="noopener">
              {t({ en: 'Register as a Worker', ur: 'Worker register karein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
            </a>
          </div>
          <p className="v4-sublabel"><Icon id="i-phone" /> {t({ en: 'Instant web access — no store download required', ur: 'Foran web par — store se download ki zaroorat nahi' })}</p>
        </div>
      </div>
    </section>
  );
}
