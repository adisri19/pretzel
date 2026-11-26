import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import styles from './PathsSection.module.css';

export function PathsSection() {
  return (
    <section
      className={`tp-scene tp-paths ${styles.paths}`}
      data-pup-scene="true"
      data-tone="light"
      aria-labelledby="paths-title"
      style={
        {
          '--sky-top': '#fbe3b4',
          '--sky-bottom': '#f7d18d',
        } as React.CSSProperties
      }
    >
      <div className={`gutter ${styles.inner}`}>
        <h2 id="paths-title" className={`tp-paths__title font-plush text-huge ${styles.title}`}>
          Two ways to meet your puppy
        </h2>

        <div className={`tp-fork ${styles.fork}`}>
          <div aria-hidden="true" className={`tp-fork__post ${styles.post}`} />

          {/* Left branch: Puppies in Dubai showroom */}
          <article className={`tp-way tp-way--left ${styles.way} ${styles.wayLeft}`} aria-labelledby="way-local">
            <h3 id="way-local" className={`tp-sign tp-sign--left font-plush ${styles.sign} ${styles.signLeft}`}>
              Puppies in Dubai
            </h3>

            <div className={`tp-way__scene ${styles.wayScene}`}>
              <svg viewBox="0 0 300 120" className={`tp-way__skyline ${styles.skyline}`} aria-hidden="true">
                <path
                  d="M4 116h292M20 116V78h16v38M44 116V60h18v56M70 116V84h12v32M150 116V36l4-6v-14l3-4 3 4v14l4 6v80M118 116V70l12-8v54M174 116V64l14 8v44M200 116V82h18v34M226 116V56h14v60M248 116V88h22v28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <figure className={`tp-window ${styles.window}`}>
                <span className={`tp-window__glass ${styles.windowGlass}`}>
                  <Image
                    src="/media/FHyoHcIosLZE/60f6e7e00a/27b888_323008bb0f6a41d4bde2a0da7206cd98f000.jpg"
                    alt="A tiny apricot teddy bear puppy held up in the TeddyPups showroom"
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 16rem, 60vw"
                    style={{
                      objectFit: 'cover',
                      objectPosition: '54.3% 48.3%',
                      backgroundColor: '#685848',
                    }}
                  />
                </span>
                <figcaption className={`font-scrawl ${styles.windowCaption}`}>
                  In our showroom
                </figcaption>
              </figure>
            </div>

            <p className={`tp-way__text ${styles.wayText}`}>
              See them, love them, take them home. Come meet our locally available
              puppies before you decide.
            </p>
            <Link href="/puppies?origin=local" className={`btn btn-primary ${styles.wayCta}`}>
              Meet local puppies
            </Link>
          </article>

          {/* Right branch: Imported for you */}
          <article className={`tp-way tp-way--right ${styles.way} ${styles.wayRight}`} aria-labelledby="way-imported">
            <h3 id="way-imported" className={`tp-sign tp-sign--right font-plush ${styles.sign} ${styles.signRight}`}>
              Imported for you
            </h3>

            <div className={`tp-way__scene ${styles.wayScene}`}>
              <div className={`tp-flight ${styles.flight}`}>
                <svg
                  viewBox="0 0 660 300"
                  role="img"
                  aria-label="A plane bringing a Korean Teacup Maltipoo puppy from Korea to Dubai"
                >
                  <defs>
                    <clipPath id="tp-porthole-clip">
                      <circle r="25" />
                    </clipPath>
                  </defs>
                  <path d="M40 250 C 170 40, 470 20, 620 168" className={styles.flightRoute} />
                  <circle cx="40" cy="250" r="7" className={styles.flightDot} />
                  <circle cx="620" cy="168" r="7" className={styles.flightDot} />
                  <text x="40" y="284" textAnchor="middle" className={`font-scrawl ${styles.flightLabel}`}>
                    Korea
                  </text>
                  <text x="620" y="202" textAnchor="middle" className={`font-scrawl ${styles.flightLabel}`}>
                    Dubai
                  </text>
                  <g transform="translate(410 70)" className={styles.planeGroup}>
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
                    <g transform="translate(10 2)">
                      <image
                        href="/media/gAaGwoGej2g6/5523e884dd/b942a5_50f0ae67c9ff437d911597d52a9e63b3-mv2.jpg"
                        x="-25"
                        y="-25"
                        width="50"
                        height="50"
                        clipPath="url(#tp-porthole-clip)"
                        preserveAspectRatio="xMidYMid slice"
                      />
                      <circle r="25" className={styles.flightPorthole} />
                    </g>
                  </g>
                </svg>
              </div>
            </div>

            <p className={`tp-way__text ${styles.wayText}`}>
              Exclusive Korean teacup puppies, delivered. Order from the world&apos;s
              most reputable breeders and let us handle the import.
            </p>
            <Link href="/puppies?origin=imported" className={`btn btn-primary ${styles.wayCta}`}>
              See imported puppies
            </Link>
          </article>

          {/* Center Teddy */}
          <div className={`tp-fork__teddy ${styles.forkTeddy}`}>
            <TeddyMascot pose="sit" facing="right" blinkDelay="1.5s" />
          </div>
        </div>
      </div>
    </section>
  );
}
