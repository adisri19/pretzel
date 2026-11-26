import React from 'react';
import { trustEntries } from '@/data/trustEntries';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import styles from './TrustBook.module.css';

function StampGlyph({ id }: { id: string }) {
  switch (id) {
    case 'health':
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={styles.stampIcon}>
          <path d="M32 54C16 43 8 34 8 24c0-7 5.4-12 12-12 5 0 9 3 12 7 3-4 7-7 12-7 6.6 0 12 5 12 12 0 10-8 19-24 30z" />
          <path d="M22 30h7l3-7 4 13 3-6h7" />
        </svg>
      );
    case 'travel':
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={styles.stampIcon}>
          <path d="M6 36l22-3 12-17h6l-6 17 12-1 6-7h3l-2 10 2 10h-3l-6-7-12-1 6 17h-6L28 37 6 36z" />
          <path d="M8 50c10 4 20 4 30 0" strokeDasharray="2 7" />
        </svg>
      );
    case 'support':
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={styles.stampIcon}>
          <path d="M10 14h44v28H30l-12 10v-10h-8z" />
          <path d="M22 28h0M32 28h0M42 28h0" strokeWidth="5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={styles.stampIcon}>
          <circle cx="32" cy="32" r="22" />
          <path d="M10 32h44M32 10c-8 8-8 36 0 44M32 10c8 8 8 36 0 44" />
        </svg>
      );
  }
}

const SHAPE_CLASS: Record<string, string> = {
  round: styles.stampRound,
  ticket: styles.stampTicket,
  oval: styles.stampOval,
  scallop: styles.stampScallop,
};

export function TrustBook() {
  return (
    <section
      className={`tp-scene tp-passport ${styles.section}`}
      data-pup-scene="true"
      data-tone="light"
      aria-labelledby="trust-title"
      style={
        {
          '--sky-top': '#f0b866',
          '--sky-bottom': '#a65a30',
        } as React.CSSProperties
      }
    >
      <div className="gutter">
        <div className={`tp-book ${styles.book}`}>
          <div className={`tp-book__page tp-book__page--left ${styles.page} ${styles.pageLeft}`}>
            <p className={`tp-book__kicker font-scrawl ${styles.kicker}`}>puppy passport</p>
            <h2 id="trust-title" className={`tp-book__title font-plush ${styles.title}`}>
              Why families trust TeddyPups
            </h2>
            <p className={`tp-book__body ${styles.body}`}>
              Every puppy comes vaccinated, dewormed, and with a verified health
              certificate from licensed vets — with 24/7 support before and after
              they join your home.
            </p>

            <div className={`tp-book__teddy ${styles.teddyWrap}`}>
              <TeddyMascot pose="sit" facing="left" blinkDelay="2s" />
            </div>
          </div>

          <ul className={`tp-book__page tp-book__page--right ${styles.page} ${styles.pageRight}`}>
            {trustEntries.map((entry) => (
              <li
                key={entry.id}
                className={`tp-entry ${styles.entry}`}
                data-reveal="true"
                style={{ '--d': `${entry.index * 90}ms` } as React.CSSProperties}
              >
                <div
                  className={`tp-stamp ${styles.stamp} ${SHAPE_CLASS[entry.stampShape]}`}
                  style={
                    {
                      '--ink-stamp': entry.inkColor,
                      '--tilt': entry.tilt,
                      '--i': entry.index,
                    } as React.CSSProperties
                  }
                >
                  <StampGlyph id={entry.id} />
                  <span className={`tp-stamp__title font-plush ${styles.stampTitle}`}>
                    {entry.title}
                  </span>
                </div>
                <p className={`tp-entry__text ${styles.entryText}`}>{entry.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* City skyline sunset transition into Dusk */}
      <div className={`tp-horizon ${styles.horizon}`} aria-hidden="true">
        <div className={`tp-horizon__sun ${styles.horizonSun}`} />
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className={`tp-horizon__city ${styles.horizonCity}`}
        >
          <path d="M0 160V118h34v-14h22v-22h30v34h18V96h26v30h22v-18h16v-30h34v40h20V70h28v56h24V98h18v-26h30v54h20v-38h26v-40l14-6 14 6v40h22v46h18V84h26v-30h22v50h24V76h36v50h20V96h18v-58h30v44h14V96h22v-30h16v22h26v-52l6-8v-24l4-6v-30l3-18 3 18v30l4 6v24l6 8v52h26v30h22V82h30v-20h24v48h20V90h28v-36h26v56h18V74h30v36h22V94h26v-24h30v62h20V102h26v20h34v38z" />
        </svg>
      </div>
    </section>
  );
}
