'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import QRCode from 'qrcode';
import StatsBandSection from '@/components/sections/StatsBandSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';

export default function DownloadAppPage() {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrError, setQrError] = useState<boolean>(false);

  useEffect(() => {
    QRCode.toDataURL('https://karobarlink.com/app', {
      width: 220,
      margin: 1,
      color: {
        dark: '#082c63',
        light: '#ffffff',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrError(true));
  }, []);

  return (
    <div className="landing-shell">

      <main id="main">
        <section
          style={{
            padding: 'var(--s-12) 0',
            minHeight: 'calc(100vh - 160px)',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div className="container-wide">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'var(--s-10)',
                alignItems: 'center',
              }}
            >
              {/* Left Column */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                }}
              >
                <h1
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 800,
                    color: 'var(--kb-navy)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.15,
                    marginBottom: 'var(--s-6)',
                  }}
                >
                  Your{' '}
                  <span style={{ color: 'var(--kb-blue)' }}>
                    Karobar<span style={{ color: '#FFD43B' }}>Link</span>
                  </span>{' '}
                  experience awaits!
                </h1>

                {/* QR & Store Actions Block */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    width: '330px',
                    maxWidth: '100%',
                  }}
                >
                  <div
                    style={{
                      padding: 'var(--s-3)',
                      background: 'var(--surface)',
                      border: '1px solid var(--line)',
                      borderRadius: 'var(--r-lg)',
                      boxShadow: 'var(--shadow-1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: '175px',
                        height: '175px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {qrDataUrl ? (
                        <Image
                          src={qrDataUrl}
                          alt="KarobarLink App Download QR Code"
                          width={175}
                          height={175}
                          unoptimized
                          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                        />
                      ) : qrError ? (
                        <div
                          style={{
                            textAlign: 'center',
                            padding: 'var(--s-2)',
                            fontSize: '0.75rem',
                            color: 'var(--ink-2)',
                            fontWeight: 500,
                          }}
                        >
                          Scan code unavailable. Use store links below.
                        </div>
                      ) : (
                        <div
                          style={{
                            width: '24px',
                            height: '24px',
                            border: '2px solid var(--kb-blue)',
                            borderTopColor: 'transparent',
                            borderRadius: 'var(--r-pill)',
                          }}
                        />
                      )}
                    </div>
                  </div>

                  <p
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--ink-2)',
                      margin: 'var(--s-3) 0',
                      textAlign: 'center',
                    }}
                  >
                    Or
                  </p>

                  {/* Store Download Buttons */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 'var(--s-3)',
                      width: '100%',
                    }}
                  >
                    <a
                      href={
                        process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
                        'https://play.google.com/store/apps'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ width: '155px', display: 'block' }}
                      title="Get it on Google Play"
                    >
                      <Image
                        src="/google-play-badge.svg"
                        alt="Get it on Google Play"
                        width={155}
                        height={46}
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                      />
                    </a>

                    <a
                      href={
                        process.env.NEXT_PUBLIC_APP_STORE_URL ||
                        'https://apps.apple.com'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ width: '155px', display: 'block' }}
                      title="Download on the App Store"
                    >
                      <Image
                        src="/app-store-badge.svg"
                        alt="Download on the App Store"
                        width={155}
                        height={46}
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                      />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column (Hero Graphic) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                }}
              >
                <div style={{ width: '100%', maxWidth: '720px' }}>
                  <Image
                    src="/onboarding-hero.png"
                    alt="KarobarLink Mobile Experience"
                    width={1000}
                    height={600}
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxHeight: 'calc(100vh - 200px)',
                      objectFit: 'contain',
                    }}
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <StatsBandSection />
        <HowItWorksSection />
      </main>

    </div>
  );
}
