'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { heroLineup } from '@/data/puppies';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { ScallopEdge } from '@/components/ScallopEdge/ScallopEdge';
import { WHATSAPP_URL } from '@/components/WhatsAppButton/WhatsAppButton';
import styles from './PuppyLineup.module.css';

export function PuppyLineup() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [peekStates, setPeekStates] = useState<Record<number, 'duck' | 'pop'>>({});

  // Subtle idle peekaboo duck & pop across lineup seats (skipped if reduced motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let idx = 0;
    let popTimer: number | undefined;
    let clearTimer: number | undefined;

    const interval = window.setInterval(() => {
      const target = (idx * 5 + 2) % heroLineup.length;
      idx += 1;

      setPeekStates((prev) => ({ ...prev, [target]: 'duck' }));

      popTimer = window.setTimeout(() => {
        setPeekStates((prev) => ({ ...prev, [target]: 'pop' }));
        clearTimer = window.setTimeout(() => {
          setPeekStates((prev) => {
            const copy = { ...prev };
            delete copy[target];
            return copy;
          });
        }, 620);
      }, 420);
    }, 4600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(popTimer);
      window.clearTimeout(clearTimer);
    };
  }, []);

  return (
    <section
      className={`tp-scene tp-hero ${styles.hero}`}
      data-pup-scene="true"
      data-tone="light"
      aria-labelledby="hero-title"
      style={
        {
          '--sky-top': '#fffdf8',
          '--sky-bottom': '#fff1d8',
          '--quilt': '#fff1d8',
        } as React.CSSProperties
      }
    >
      <span className={`tp-hero__sun ${styles.sun}`} aria-hidden="true" />

      <div className={`tp-hero__copy gutter ${styles.copy}`}>
        <p className={`tp-hero__note font-scrawl ${styles.note}`}>
          every puppy is family
          <svg
            viewBox="0 0 220 24"
            preserveAspectRatio="none"
            className={styles.wavyUnderline}
            aria-hidden="true"
          >
            <path
              d="M4 14c18-10 30 8 48-1s28-9 46 0 30 8 48-1 30-9 48 0 18 2 22 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </p>

        <h1 id="hero-title" className={`tp-hero__title font-plush ${styles.title}`}>
          <span className={styles.line}>Premium teacup</span>
          <span className={`${styles.line} ${styles.line2}`}>puppies in Dubai</span>
        </h1>

        <p className={`tp-hero__lede ${styles.lede}`}>
          Meet your new best friend in our Dubai showroom, or order a rare
          miniature breed from trusted breeders worldwide.
        </p>

        <div className={`tp-hero__actions ${styles.actions}`}>
          <Link href="/puppies" className="btn btn-primary">
            View available puppies
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </div>

      <div className={`tp-hero__stage ${styles.stage}`}>
        <div className={styles.teddyWrap}>
          <TeddyMascot
            pose="peek"
            facing="right"
            blinkDelay="0.6s"
            label="Teddy, peeking over the quilt"
          />
        </div>

        <ul className={`tp-lineup ${styles.lineup}`} aria-label="Some of the puppies in our showroom">
          {heroLineup.map(({ puppy, x, w, peek, tilt, i }) => (
            <li
              key={puppy.slug}
              className={`tp-lineup__seat ${styles.seat}`}
              style={
                {
                  '--x': x,
                  '--w': w,
                  '--peek': peek,
                  '--tilt': tilt,
                  '--i': i,
                } as React.CSSProperties
              }
            >
              <Link
                href={`/puppies/${puppy.slug}`}
                className={`tp-lineup__pup ${styles.pupLink}`}
                data-state={activeIndex === i ? undefined : peekStates[i]}
                aria-label={`Meet ${puppy.displayName}, ${puppy.breed}`}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex((prev) => (prev === i ? null : prev))}
                onFocus={() => setActiveIndex(i)}
                onBlur={() => setActiveIndex((prev) => (prev === i ? null : prev))}
              >
                <span className={`tp-lineup__photo ${styles.photoFrame}`}>
                  <Image
                    src={puppy.image}
                    alt={puppy.alt}
                    fill
                    priority
                    sizes="11rem"
                    style={{
                      objectFit: 'cover',
                      objectPosition: `${puppy.imgPosition.x} ${puppy.imgPosition.y}`,
                      backgroundColor: puppy.imgBgColor,
                    }}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Name tags layer above quilt */}
        <ul className={`tp-lineup tp-lineup--tags ${styles.lineupTags}`} aria-hidden="true">
          {heroLineup.map(({ puppy, x, w, peek, tilt, i }) => (
            <li
              key={`${puppy.slug}-tag`}
              className={`tp-lineup__seat ${styles.seat}`}
              style={
                {
                  '--x': x,
                  '--w': w,
                  '--peek': peek,
                  '--tilt': tilt,
                  '--i': i,
                } as React.CSSProperties
              }
            >
              <span
                className={`tp-lineup__ghost ${styles.ghost}`}
                data-tag={activeIndex === i ? 'show' : undefined}
              >
                <span className={`tp-lineup__name font-scrawl ${styles.nameTag}`}>
                  {puppy.displayName}
                </span>
              </span>
            </li>
          ))}
        </ul>

        <div className={`tp-quilt ${styles.quilt}`} aria-hidden="true">
          <ScallopEdge variant="scallop" fill="#fff1d8" className={styles.quiltEdge} />
        </div>
      </div>
    </section>
  );
}
