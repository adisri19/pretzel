'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { WHATSAPP_URL } from '@/components/WhatsAppButton/WhatsAppButton';
import styles from './ChatJourney.module.css';

const STEPS = [
  {
    num: 1,
    title: 'Choose your breed',
    text: "Select your preferred breed or tell us what you're looking for. We'll guide you based on availability and your lifestyle.",
  },
  {
    num: 2,
    title: 'Get photos & details',
    text: 'Our team will share real photos, health details, and all necessary information directly on WhatsApp.',
  },
  {
    num: 3,
    title: 'Secure & safe delivery',
    text: 'Once confirmed, we handle everything professionally and ensure your puppy reaches you safely and stress-free.',
  },
];

const BREED_CHIPS = [
  { label: 'Maltipoo', href: '/puppies?breed=Maltipoo' },
  { label: 'Pomeranian', href: '/puppies?breed=Pomeranian' },
  { label: 'Poodle', href: '/puppies?breed=Poodle' },
  { label: 'Cavapoo', href: '/puppies?breed=Cavapoo' },
  { label: 'Shih Tzu', href: '/puppies?breed=Shih+Tzu' },
  { label: 'Korean teacup', href: '/puppies?breed=Teacup' },
];

const SHOWROOM_SNAPS = [
  {
    src: '/media/FHyoHcIosLZE/60f6e7e00a/27b888_323008bb0f6a41d4bde2a0da7206cd98f000.jpg',
    alt: 'Apricot teddy bear puppy in our Dubai showroom',
    pos: '54.3% 48.3%',
  },
  {
    src: '/media/Vi-kzyvemRl4/e740ed8a24/27b888_323008bb0f6a41d4bde2a0da7206cd98f001.jpg',
    alt: 'Tiny teacup puppy photo 2',
    pos: '50% 45%',
  },
  {
    src: '/media/g_e4ebbc7fyG/8276289ae7/27b888_323008bb0f6a41d4bde2a0da7206cd98f002.jpg',
    alt: 'Tiny teacup puppy photo 3',
    pos: '50% 45%',
  },
  {
    src: '/media/skvodl2NZiKq/cefab5eee9/27b888_323008bb0f6a41d4bde2a0da7206cd98f003.jpg',
    alt: 'Tiny teacup puppy photo 4',
    pos: '50% 45%',
  },
];

export function ChatJourney() {
  const [activeStep, setActiveStep] = useState(1);
  const [playing, setPlaying] = useState(false);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLLIElement[];
    if (els.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-num') || '1');
            setActiveStep(idx);
          }
        });
      },
      { threshold: 0.55, rootMargin: '-15% 0px -30% 0px' }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (activeStep !== 2 && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
      setPlaying(false);
    }
  }, [activeStep]);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setPlaying(true);
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      id="tp-chat"
      className={`tp-scene tp-chat ${styles.chat}`}
      data-pup-scene="true"
      data-tone="light"
      aria-labelledby="journey-title"
      style={
        {
          '--sky-top': '#f7d18d',
          '--sky-bottom': '#f0b866',
        } as React.CSSProperties
      }
    >
      <div className={`gutter ${styles.inner}`}>
        <div className={`tp-chat__grid ${styles.grid}`}>
          {/* Left column: 3 steps */}
          <div className={styles.copyCol}>
            <h2 id="journey-title" className="font-plush text-huge">
              Your puppy journey
            </h2>
            <p className={`text-lede ${styles.subtext}`}>
              A premium, step-by-step concierge experience. We make adoption simple,
              secure, and purely joyful.
            </p>

            <ol className={`tp-chat__steps ${styles.steps}`}>
              {STEPS.map((step, i) => {
                const isCurrent = activeStep === step.num;
                const isDone = activeStep > step.num;
                return (
                  <li
                    key={step.num}
                    ref={(el) => {
                      stepRefs.current[i] = el;
                    }}
                    data-step-num={step.num}
                    data-active={isCurrent ? 'true' : undefined}
                    data-done={isDone ? 'true' : undefined}
                    className={`tp-chat__step ${styles.step}`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveStep(step.num)}
                      className={`tp-chat__num font-plush ${styles.num}`}
                      aria-label={`Show step ${step.num} preview`}
                    >
                      {step.num}
                    </button>
                    <h3 className={`tp-chat__title font-plush ${styles.stepTitle}`}>
                      {step.title}
                    </h3>
                    <p className={`tp-chat__text ${styles.stepText}`}>{step.text}</p>
                  </li>
                );
              })}
            </ol>

            <div className={`tp-chat__cta ${styles.cta}`}>
              <Link href="/how-it-works" className="btn btn-primary">
                How it works
              </Link>
            </div>
          </div>

          {/* Right column: Sticky WhatsApp phone simulator + Teddy */}
          <div className={`tp-chat__side ${styles.side}`}>
            <div className={`tp-phone ${styles.phone}`}>
              <div className={`tp-phone__bar ${styles.phoneBar}`}>
                <Image
                  src="/brand/logo.png"
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  className={styles.phoneAvatar}
                />
                <div>
                  <span className={styles.phoneName}>TeddyPups U.A.E.</span>
                  <span className={styles.phoneStatus}>online</span>
                </div>
              </div>

              <div className={`tp-phone__screen ${styles.phoneScreen}`}>
                {/* Step 1 messages */}
                <div className={`tp-msg-group ${styles.msgGroup}`} data-show={activeStep === 1 ? 'true' : 'false'}>
                  <div className={`${styles.msg} ${styles.msgMe}`}>
                    Hi TeddyPups! I&apos;d love to know more about your puppies.
                  </div>
                  <div className={`${styles.msg} ${styles.msgThem}`}>
                    <p>
                      Select your preferred breed or tell us what you&apos;re looking
                      for. We&apos;ll guide you based on availability and your lifestyle.
                    </p>
                    <div className={styles.chips}>
                      {BREED_CHIPS.map((chip) => (
                        <Link key={chip.label} href={chip.href}>
                          {chip.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Step 2 messages */}
                <div className={`tp-msg-group ${styles.msgGroup}`} data-show={activeStep === 2 ? 'true' : 'false'}>
                  <div className={`${styles.msg} ${styles.msgThem} ${styles.msgMedia}`}>
                    <div className={styles.snaps}>
                      {SHOWROOM_SNAPS.map((snap) => (
                        <span key={snap.src} className={styles.snapOne}>
                          <Image
                            src={snap.src}
                            alt={snap.alt}
                            fill
                            loading="lazy"
                            sizes="96px"
                            style={{ objectFit: 'cover', objectPosition: snap.pos }}
                          />
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className={`${styles.msg} ${styles.msgThem} ${styles.msgMedia}`}>
                    <div className={styles.clip}>
                      <video
                        ref={videoRef}
                        src="/media/dSAUmXs8Qai9/ef39cbea20/27b888_323008bb0f6a41d4bde2a0da7206cd98-720p.mp4"
                        poster="/media/FHyoHcIosLZE/60f6e7e00a/27b888_323008bb0f6a41d4bde2a0da7206cd98f000.jpg"
                        playsInline
                        loop
                        muted
                      />
                      <button
                        type="button"
                        onClick={toggleVideo}
                        className={styles.clipPlay}
                        aria-pressed={playing}
                        aria-label={playing ? 'Pause puppy clip' : 'Play puppy clip'}
                      >
                        {playing ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="6" y="5" width="4" height="14" rx="1" />
                            <rect x="14" y="5" width="4" height="14" rx="1" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M8 5.5v13l11-6.5z" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Step 3 messages */}
                <div className={`tp-msg-group ${styles.msgGroup}`} data-show={activeStep === 3 ? 'true' : 'false'}>
                  <div className={`${styles.msg} ${styles.msgThem}`}>
                    <p>
                      Verified vet check, vaccinations, and safe door-to-door arrival
                      across the UAE — all handled for you.
                    </p>
                    <svg viewBox="0 0 220 70" className={styles.routeSvg} aria-hidden="true">
                      <path d="M18 52 C 70 10, 145 10, 192 44" className={styles.routeLine} />
                      <circle cx="18" cy="52" r="4.5" className={styles.routeDot} />
                      <path d="M178 44 L192 32 L206 44 V58 H178 Z" className={styles.routeHome} />
                      <path
                        d="M192 50c-3-2.2-4.5-3.8-4.5-5.6a2.3 2.3 0 0 1 4.5-.5 2.3 2.3 0 0 1 4.5.5c0 1.8-1.5 3.4-4.5 5.6z"
                        className={styles.routeHeart}
                      />
                    </svg>
                  </div>
                  <div className={styles.typing} data-show="true" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.compose}
              >
                <span>Message us on WhatsApp</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 11.5 21 3l-8.5 18-2.3-7.2L3 11.5z" />
                </svg>
              </a>
            </div>

            <div className={`tp-chat__teddy ${styles.teddy}`}>
              <TeddyMascot pose="sit" facing="right" blinkDelay="1.8s" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
