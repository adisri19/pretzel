'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import styles from './HowItWorks.module.css';

const DUBAI_STEPS = [
  {
    num: 1,
    tint: '#fbe3b4',
    title: 'Explore our puppies',
    text: 'Browse our website to view the available puppies. Each listing includes photos, breed details, age, and health information.',
  },
  {
    num: 2,
    tint: '#fde6de',
    title: 'Choose your puppy',
    text: 'Once you find a puppy you love, open their profile for more information or to enquire further. You can also reach out to us directly if you have any questions.',
  },
  {
    num: 3,
    tint: '#e3f0fb',
    title: 'Meet before you choose',
    text: 'Spend time bonding before making your decision.',
  },
  {
    num: 4,
    tint: '#e6f2df',
    title: 'Pick-up or delivery',
    text: 'Pick up your puppy from us or have them delivered to your home within Dubai. Our delivery service is safe and reliable, ensuring your puppy arrives comfortably.',
  },
];

const IMPORT_STEPS = [
  {
    num: 1,
    tint: '#fbe3b4',
    title: 'Reserve your puppy',
    text: 'Browse our selection of available breeds and place a reservation for the teacup puppy that captures your heart. Our reservation-only model ensures that each puppy is specifically sourced to meet your preferences.',
  },
  {
    num: 2,
    tint: '#fde6de',
    title: 'Personalized consultation',
    text: "Once your reservation is confirmed, we will work closely with you to finalize details and provide updates on your puppy's journey.",
  },
  {
    num: 3,
    tint: '#e3f0fb',
    title: 'Import and arrival',
    text: 'We manage all aspects of the import process, including health checks, travel arrangements, and necessary documentation. Your puppy will be carefully transported and will arrive ready to join your family.',
  },
  {
    num: 4,
    tint: '#e6f2df',
    title: 'Welcome home',
    text: 'Upon arrival, we provide support to help your new puppy acclimate to their new environment. Our team is available for any additional assistance and to ensure a smooth transition into your home.',
  },
];

const PROMISE_STAMPS = [
  {
    id: 'breeders',
    shape: 'round',
    ink: '#a24a1a',
    tilt: '-8deg',
    title: 'Hand-selected breeders',
    text: 'We work only with breeders who uphold the highest ethical and health standards.',
  },
  {
    id: 'transparency',
    shape: 'ticket',
    ink: '#1f6b45',
    tilt: '5deg',
    title: 'Full transparency',
    text: 'Photos, videos, and health certificates are shared before your puppy travels.',
  },
  {
    id: 'safe-delivery',
    shape: 'oval',
    ink: '#5a3a28',
    tilt: '-4deg',
    title: 'Safe, stress-free delivery',
    text: 'We handle every detail of the import process, so your puppy arrives happy, healthy, and ready to love you.',
  },
];

const DELIVERY_FEATURES = [
  {
    title: 'Take your puppy home the same day',
    text: 'Local puppies are available immediately — visit, fall in love, and go home together.',
  },
  {
    title: 'Delivery within Dubai',
    text: 'Prefer to stay home? We deliver your puppy to your door within Dubai, safely and comfortably.',
  },
  {
    title: 'Safe international cargo',
    text: 'We handle all the paperwork and ensure comfortable travel so your puppy arrives happy and stress-free.',
  },
  {
    title: 'Worldwide delivery',
    text: 'We safely deliver puppies to loving homes all around the world. Our trusted international cargo partners ensure your new furry friend travels comfortably and arrives safely, no matter the distance.',
  },
];

const WHY_CHOOSE = [
  {
    id: 'cargo',
    title: 'International cargo',
    text: 'We safely deliver puppies to loving homes all around the world. Our trusted international cargo partners ensure your new furry friend travels comfortably and arrives safely, no matter the distance.',
  },
  {
    id: 'support',
    title: 'Support 24/7',
    text: "Our team is available 24/7 to answer your questions and assist you through every step of the adoption process. From choosing your puppy to post-delivery support — we're just a message away.",
  },
  {
    id: 'health',
    title: 'Health guarantee',
    text: 'All our puppies come with a verified health certificate from licensed vets. We ensure every puppy is vaccinated, dewormed, and thoroughly checked before joining your family.',
  },
  {
    id: 'quality',
    title: 'Unique and high quality puppies',
    text: "When you choose TeddyPups, you can trust that you're getting a puppy of the highest quality. We also provide guidance and support to new pet owners, offering advice on training, nutrition, and general care to ensure a smooth transition for you and your new furry friend.",
  },
];

function StampIcon({ id }: { id: string }) {
  if (id === 'breeders' || id === 'health') {
    return (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M32 54C16 43 8 34 8 24c0-7 5.4-12 12-12 5 0 9 3 12 7 3-4 7-7 12-7 6.6 0 12 5 12 12 0 10-8 19-24 30z" />
        <path d="M22 30h7l3-7 4 13 3-6h7" />
      </svg>
    );
  }
  if (id === 'transparency' || id === 'cargo') {
    return (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 36l22-3 12-17h6l-6 17 12-1 6-7h3l-2 10 2 10h-3l-6-7-12-1 6 17h-6L28 37 6 36z" />
        <path d="M8 50c10 4 20 4 30 0" strokeDasharray="2 7" />
      </svg>
    );
  }
  if (id === 'quality') {
    return (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M26 10h12v14l8 22c2 5-1 10-7 10H25c-6 0-9-5-7-10l8-22V10z" />
        <path d="M23 10h18M21 38h22" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 14h44v28H30l-12 10v-10h-8z" />
      <path d="M22 28h0M32 28h0M42 28h0" strokeWidth="5" />
    </svg>
  );
}

function StepIcon({ num }: { num: number }) {
  if (num === 1) {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="21" cy="21" r="12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m30 30 10 10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 27c-3-2-4.4-3.6-4.4-5.2a2.2 2.2 0 0 1 4.4-.4 2.2 2.2 0 0 1 4.4.4c0 1.6-1.4 3.2-4.4 5.2z" fill="currentColor" />
      </svg>
    );
  }
  if (num === 2) {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 40C11 31 6 24.5 6 17.8 6 12.4 10.2 8 15.4 8c3.7 0 6.8 2.1 8.6 5.3C25.8 10.1 28.9 8 32.6 8 37.8 8 42 12.4 42 17.8 42 24.5 37 31 24 40z" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m17 22 5 5 9-10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (num === 3) {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M6 26l16-3 9-12h5l-4 12 9-1 4-5h2l-1 8 1 8h-2l-4-5-9-1 4 12h-5L22 27 6 26z" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M6 23 24 8l18 15M11 19v21h26V19" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 33c-3.5-2.5-5-4.3-5-6.2a2.6 2.6 0 0 1 5-.5 2.6 2.6 0 0 1 5 .5c0 1.9-1.5 3.7-5 6.2z" fill="currentColor" />
    </svg>
  );
}

export function HowItWorksClient() {
  const [way, setWay] = useState<'dubai' | 'imported'>('dubai');
  const activeSteps = way === 'dubai' ? DUBAI_STEPS : IMPORT_STEPS;

  return (
    <div data-page="how" className={`tp-page ${styles.page}`}>
      <div className={`gutter ${styles.inner}`}>
        <header className={styles.hero}>
          <h1 className="font-plush text-giant">How it works</h1>
          <p className={`text-lede ${styles.lede}`}>
            Whether you choose to visit us locally or order a premium breed from
            overseas, TeddyPups is here to make the experience unforgettable.
          </p>

          <nav aria-label="Sections on this page">
            <ol className={`tp-trail tp-trail--row tp-trail--paws ${styles.trail}`}>
              <li>
                <a href="#ways" className={styles.trailLink}>
                  <span className={`tp-trail__num font-plush ${styles.trailNum}`}>1</span>
                  <span className="font-plush-text">Two ways home</span>
                </a>
              </li>
              <li>
                <a href="#promise" className={styles.trailLink}>
                  <span className={`tp-trail__num font-plush ${styles.trailNum}`}>2</span>
                  <span className="font-plush-text">Our premium puppy promise</span>
                </a>
              </li>
              <li>
                <a href="#delivery" className={styles.trailLink}>
                  <span className={`tp-trail__num font-plush ${styles.trailNum}`}>3</span>
                  <span className="font-plush-text">Delivery &amp; collection</span>
                </a>
              </li>
              <li>
                <a href="#why" className={styles.trailLink}>
                  <span className={`tp-trail__num font-plush ${styles.trailNum}`}>4</span>
                  <span className="font-plush-text">Why choose us</span>
                </a>
              </li>
            </ol>
          </nav>
        </header>

        {/* Section 1: Two ways home */}
        <section id="ways" aria-labelledby="ways-title" className={`tp-journeys ${styles.journeys}`} data-ready="true">
          <div className={`tp-journeys__top ${styles.journeysTop}`}>
            <div>
              <p className={`font-scrawl ${styles.kicker}`}>choose your way</p>
              <h2 id="ways-title" className="font-plush text-huge">
                Two ways home
              </h2>
            </div>

            <div className={styles.journeysPick}>
              <div className={styles.journeysTeddy}>
                <TeddyMascot pose="sit" facing="right" blinkDelay="1s" />
              </div>

              <div
                className={styles.switch}
                role="tablist"
                aria-label="Puppy journey type"
                style={
                  {
                    '--n': 2,
                    '--at': way === 'dubai' ? 0 : 1,
                  } as React.CSSProperties
                }
              >
                <span className={styles.switchThumb} aria-hidden="true" />
                <button
                  type="button"
                  role="tab"
                  aria-selected={way === 'dubai'}
                  onClick={() => setWay('dubai')}
                  className={styles.switchTab}
                >
                  <span className={`font-plush ${styles.switchLabel}`}>In Dubai</span>
                  <span className={styles.switchHint}>meet in person</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={way === 'imported'}
                  onClick={() => setWay('imported')}
                  className={styles.switchTab}
                >
                  <span className={`font-plush ${styles.switchLabel}`}>Imported</span>
                  <span className={styles.switchHint}>order upon request</span>
                </button>
              </div>
            </div>
          </div>

          <div className={styles.journey} role="tabpanel">
            <div className={styles.journeyHead}>
              <div>
                <h3 className={`font-plush ${styles.journeyTitle}`}>
                  {way === 'dubai' ? 'Meet your puppy in person' : 'Order upon request'}
                </h3>
                {way === 'dubai' ? (
                  <p className={styles.journeyText}>
                    Step into our Downtown Dubai showroom and experience the joy of
                    choosing your puppy face-to-face. We source healthy,
                    well-socialized puppies from trusted local breeders, ensuring
                    they&apos;re raised with care, proper nutrition, and veterinary
                    checks.
                  </p>
                ) : (
                  <>
                    <p className={styles.journeyText}>
                      Looking for a truly exceptional companion? Our Order Upon
                      Request service gives you access to some of the world&apos;s
                      most sought-after teacup breeds — ethically sourced from the
                      most reputable, certified breeders across Europe, Korea, and
                      beyond.
                    </p>
                    <p className={styles.journeyText}>
                      From Korean teacup poodles to rare Maltese, Pom, and Yorkie
                      lines, we bring the world&apos;s finest puppies to Dubai,
                      just for you.
                    </p>
                  </>
                )}
              </div>

              {way === 'dubai' ? (
                <div className={styles.postcard} aria-hidden="true">
                  <span className={styles.postcardSun} />
                  <svg viewBox="0 0 300 120" className={styles.postcardCity}>
                    <path
                      d="M4 116h292M20 116V78h16v38M44 116V60h18v56M70 116V84h12v32M150 116V36l4-6v-14l3-4 3 4v14l4 6v80M118 116V70l12-8v54M174 116V64l14 8v44M200 116V82h18v34M226 116V56h14v60M248 116V88h22v28"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className={`font-scrawl ${styles.postcardToLeft}`}>Downtown Dubai</span>
                </div>
              ) : (
                <div className={`${styles.postcard} ${styles.postcardSky}`} aria-hidden="true">
                  <svg viewBox="0 0 420 180" className={styles.postcardRoute}>
                    <path d="M26 146 C 120 26, 290 20, 392 104" />
                  </svg>
                  <svg viewBox="0 0 120 80" className={styles.postcardPlane}>
                    <path
                      d="M12 42 C12 24 34 20 50 20 H88 C102 20 114 30 116 42 C114 54 102 62 88 62 H50 C34 62 12 58 12 42Z"
                      fill="#fffdf8"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      d="M52 20 L70 4 L86 4 L78 20Z M56 62 L74 78 L90 78 L80 62Z"
                      fill="#c2622b"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className={`font-scrawl ${styles.postcardFrom}`}>Europe · Korea</span>
                  <span className={`font-scrawl ${styles.postcardTo}`}>Dubai</span>
                </div>
              )}
            </div>

            <ol className={styles.steps}>
              {activeSteps.map((st, idx) => (
                <li
                  key={`${way}-${st.num}`}
                  className={styles.stepCard}
                  style={
                    {
                      '--i': idx,
                      '--tint': st.tint,
                    } as React.CSSProperties
                  }
                >
                  <span aria-hidden="true" className={styles.stepIcon}>
                    <StepIcon num={st.num} />
                  </span>
                  <span className={`font-plush ${styles.stepNum}`}>Step {st.num}</span>
                  <h4 className={`font-plush-text ${styles.stepTitle}`}>{st.title}</h4>
                  <p className={styles.stepText}>{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Section 2: Our premium puppy promise */}
        <section id="promise" aria-labelledby="promise-title" className={`tp-paper ${styles.promise}`}>
          <p aria-hidden="true" className="font-scrawl text-toffee-ink">
            puppy passport
          </p>
          <h2 id="promise-title" className={`font-plush text-huge ${styles.promiseTitle}`}>
            Our premium puppy promise
          </h2>

          <ul className={styles.promiseList}>
            {PROMISE_STAMPS.map((st, idx) => (
              <li key={st.id} className={styles.promiseItem}>
                <span
                  className={`${styles.stamp} ${
                    st.shape === 'ticket'
                      ? styles.stampTicket
                      : st.shape === 'oval'
                      ? styles.stampOval
                      : styles.stampRound
                  }`}
                  style={
                    {
                      '--ink-stamp': st.ink,
                      '--tilt': st.tilt,
                    } as React.CSSProperties
                  }
                >
                  <span className={styles.stampSvg}>
                    <StampIcon id={st.id} />
                  </span>
                  <span className="font-plush">{st.title}</span>
                </span>
                <p className={styles.promiseText} data-index={idx}>
                  {st.text}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 3: Delivery & collection (12-col split + flight skyline SVG) */}
        <section id="delivery" aria-labelledby="delivery-title" className={styles.delivery}>
          <div className={styles.deliveryCopy}>
            <h2 id="delivery-title" className="font-plush text-huge">
              Delivery &amp; collection
            </h2>
            <p className={`text-lede ${styles.deliveryLede}`}>
              From a same-day visit in Downtown Dubai to a flight from Korea, every
              puppy travels comfortably and arrives safely.
            </p>

            <ul className={styles.deliveryGrid}>
              {DELIVERY_FEATURES.map((item) => (
                <li key={item.title} className={styles.deliveryItem}>
                  <h3 className={`font-plush-text ${styles.featureTitle}`}>{item.title}</h3>
                  <p className={styles.featureText}>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.deliveryScene}>
            <svg viewBox="0 0 300 120" className={styles.deliverySkyline} aria-hidden="true">
              <path
                d="M4 116h292M20 116V78h16v38M44 116V60h18v56M70 116V84h12v32M150 116V36l4-6v-14l3-4 3 4v14l4 6v80M118 116V70l12-8v54M174 116V64l14 8v44M200 116V82h18v34M226 116V56h14v60M248 116V88h22v28"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className={styles.deliveryFlight}>
              <svg viewBox="0 0 660 300" role="img" aria-label="A plane flying puppies from Korea to Dubai">
                <path d="M40 250 C 170 40, 470 20, 620 168" className={styles.flightRoute} />
                <circle cx="40" cy="250" r="7" className={styles.flightDot} />
                <circle cx="620" cy="168" r="7" className={styles.flightDot} />
                <text x="40" y="284" textAnchor="middle" className={`font-scrawl ${styles.flightLabel}`}>
                  Korea
                </text>
                <text x="620" y="202" textAnchor="middle" className={`font-scrawl ${styles.flightLabel}`}>
                  Dubai
                </text>
                <g transform="translate(410 70)" className={styles.deliveryPlane}>
                  <g transform="translate(-126 -78)">
                    <path d="M28 60 L8 26 L34 26 L60 54 Z" className={styles.flightWing} />
                    <path
                      d="M108 112 L142 156 L172 156 L158 112 Z"
                      className={`${styles.flightWing} ${styles.flightWingFar}`}
                    />
                    <path
                      d="M20 80 C20 52 52 44 80 44 L168 44 C200 44 224 60 232 80 C224 100 200 112 168 112 L80 112 C52 112 20 104 20 80 Z"
                      className={styles.flightBody}
                    />
                    <path d="M104 44 L138 2 L168 2 L154 44 Z" className={styles.flightWing} />
                    <path d="M206 64 C215 67 221 73 224 80" className={styles.flightLine} />
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </section>

        {/* Section 4: Why choose us (12-col editorial icon list) */}
        <section id="why" aria-labelledby="why-title" className={styles.why}>
          <div className={styles.whyIntro}>
            <h2 id="why-title" className="font-plush text-huge">
              Why choose us
            </h2>
            <p className={`text-lede ${styles.deliveryLede}`}>
              We&apos;re here to help you find a new family member. From the moment
              you visit our site to the joyful day your puppy arrives at your
              door, we&apos;re with you every step of the way. Our mission is to
              make the entire adoption process smooth, transparent, and full of
              love.
            </p>
            <div className={styles.bottomCtas}>
              <WhatsAppButton label="Ask us on WhatsApp" variant="whatsapp" />
              <Link href="/puppies" className="btn btn-primary">
                See available puppies
              </Link>
            </div>
          </div>

          <ul className={styles.whyList}>
            {WHY_CHOOSE.map((item) => (
              <li key={item.id} className={styles.whyItem}>
                <span className={styles.whyIcon} aria-hidden="true">
                  <StampIcon id={item.id} />
                </span>
                <div>
                  <h3 className={`font-plush ${styles.whyItemTitle}`}>{item.title}</h3>
                  <p className={styles.featureText}>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
