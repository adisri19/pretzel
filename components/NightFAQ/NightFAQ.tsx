import React from 'react';
import Link from 'next/link';
import { homeFaqs } from '@/data/faqs';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import styles from './NightFAQ.module.css';

const NIGHT_STARS = [
  { left: '8%', top: '12%', size: '16.2px', delay: '0.00s' },
  { left: '22%', top: '30%', size: '9px', delay: '0.40s' },
  { left: '41%', top: '8%', size: '12.6px', delay: '0.80s' },
  { left: '57%', top: '22%', size: '8.1px', delay: '1.20s' },
  { left: '72%', top: '6%', size: '14.4px', delay: '1.60s' },
  { left: '88%', top: '18%', size: '10.8px', delay: '2.00s' },
  { left: '95%', top: '42%', size: '9px', delay: '2.40s' },
  { left: '4%', top: '58%', size: '10.8px', delay: '2.80s' },
  { left: '34%', top: '70%', size: '7.2px', delay: '3.20s' },
  { left: '63%', top: '84%', size: '9.9px', delay: '3.60s' },
  { left: '83%', top: '66%', size: '12.6px', delay: '4.00s' },
];

export function NightFAQ() {
  return (
    <section
      className={`tp-scene tp-night ${styles.night}`}
      data-pup-scene="true"
      data-tone="dark"
      aria-labelledby="questions-title"
      style={
        {
          '--sky-top': '#4d2b19',
          '--sky-bottom': '#2f1a10',
        } as React.CSSProperties
      }
    >
      <div className={`tp-night__stars ${styles.stars}`} aria-hidden="true">
        {NIGHT_STARS.map((star, idx) => (
          <svg
            key={idx}
            viewBox="0 0 40 40"
            fill="currentColor"
            aria-hidden="true"
            className="tp-twinkle"
            style={
              {
                left: star.left,
                top: star.top,
                width: star.size,
                '--delay': star.delay,
              } as React.CSSProperties
            }
          >
            <path d="M20 3c1.6 9.4 7.6 15.4 17 17-9.4 1.6-15.4 7.6-17 17-1.6-9.4-7.6-15.4-17-17 9.4-1.6 15.4-7.6 17-17z" />
          </svg>
        ))}
      </div>

      <div className={`tp-night__grid gutter ${styles.grid}`}>
        <div className={styles.intro}>
          <h2 id="questions-title" className="font-plush text-huge">
            Questions, answered
          </h2>
          <div className={`tp-night__cta ${styles.cta}`}>
            <Link href="/faq" className="btn btn-ghost">
              Read all questions
            </Link>
          </div>

          <div className={`tp-night__pup ${styles.pupWrap}`}>
            <span className={`font-plush tp-night__wonder ${styles.wonder}`} aria-hidden="true">
              ?
            </span>
            <TeddyMascot pose="tilt" facing="right" blinkDelay="2.4s" />
          </div>
        </div>

        <dl className={`tp-night__list ${styles.list}`}>
          {homeFaqs.map((item) => (
            <div key={item.q} className={styles.qaItem} data-reveal="true">
              <dt className={`font-plush tp-qa__q ${styles.qaQ}`}>
                <svg
                  viewBox="0 0 40 40"
                  fill="currentColor"
                  aria-hidden="true"
                  className={styles.qaStar}
                >
                  <path d="M20 3c1.6 9.4 7.6 15.4 17 17-9.4 1.6-15.4 7.6-17 17-1.6-9.4-7.6-15.4-17-17 9.4-1.6 15.4-7.6 17-17z" />
                </svg>
                <span>{item.q}</span>
              </dt>
              <dd className={styles.qaA}>{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
