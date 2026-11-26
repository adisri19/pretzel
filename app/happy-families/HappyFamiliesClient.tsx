'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { happyFamilyPolaroids, type PolaroidItem } from '@/data/polaroids';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { PolaroidLightbox } from '@/components/PolaroidLightbox/PolaroidLightbox';
import styles from './HappyFamilies.module.css';

function PolaroidTapes({ item }: { item: PolaroidItem }) {
  if (item.tape === 'both') {
    return (
      <>
        <span className="tp-tape tp-tape--tl" style={{ '--tape': item.tapeColor } as React.CSSProperties} aria-hidden="true" />
        <span className="tp-tape tp-tape--tr" style={{ '--tape': item.tapeColor2 ?? item.tapeColor } as React.CSSProperties} aria-hidden="true" />
      </>
    );
  }
  const modClass =
    item.tape === 'left'
      ? 'tp-tape--left'
      : item.tape === 'right'
      ? 'tp-tape--right'
      : 'tp-tape--center';
  return (
    <span className={`tp-tape ${modClass}`} style={{ '--tape': item.tapeColor } as React.CSSProperties} aria-hidden="true" />
  );
}

export function HappyFamiliesClient() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <div data-page="families" className={`tp-page ${styles.page}`}>
      <section aria-labelledby="hf-title" className={`tp-memories ${styles.memories}`}>
        <div className={`gutter ${styles.inner}`}>
          <div className={`tp-memories__head ${styles.head}`}>
            <div>
              <p className="font-scrawl text-toffee-ink" data-reveal="true">
                our wall of happy endings
              </p>
              <h1 id="hf-title" className={`font-plush text-giant ${styles.title}`} data-reveal="true">
                Happy families
                <svg viewBox="0 0 32 30" className={styles.heart} fill="currentColor" aria-hidden="true">
                  <path d="M16 28C5 20.5 1 15 1 9.5 1 4.8 4.8 1 9.5 1c3 0 5.5 1.7 6.5 4.2C17 2.7 19.5 1 22.5 1 27.2 1 31 4.8 31 9.5 31 15 27 20.5 16 28z" />
                </svg>
              </h1>
              <p className={`text-lede ${styles.lede}`} data-reveal="true">
                Nothing makes us happier than seeing our puppies in loving homes! Here
                are some beautiful moments shared by our amazing clients after welcoming
                their furry friends.
              </p>
              <p className={styles.countLine} data-reveal="true">
                <strong className="font-plush">{happyFamilyPolaroids.length}</strong> moments and counting
              </p>
            </div>

            <figure className={`tp-memories__note ${styles.note}`} data-reveal="true">
              <blockquote>
                “TeddyPups truly made our dream a reality. They supported us at every
                step of the import journey. Our Maltipoo arrived healthy, cheerful,
                and absolutely perfect. Having 24/7 support throughout the process
                gave us complete peace of mind.”
              </blockquote>
              <figcaption className="font-scrawl">
                Sarah M., Dubai, UAE
              </figcaption>
            </figure>
          </div>

          <ul className={`tp-wall ${styles.wall}`} aria-label="Customer puppy photos">
            {happyFamilyPolaroids.map((item, idx) => (
              <li
                key={item.src}
                className={styles.wallItem}
                data-reveal="true"
                style={
                  {
                    '--tilt': item.tilt,
                    '--d': `${(idx % 6) * 50}ms`,
                  } as React.CSSProperties
                }
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={styles.printBtn}
                  aria-label={`View family photo: ${item.alt}`}
                >
                  <svg viewBox="0 0 64 64" className={styles.wallPaw} aria-hidden="true" fill="currentColor">
                    <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
                  </svg>
                  <span className={`tp-polaroid ${styles.polaroid}`}>
                    <PolaroidTapes item={item} />
                    <span className={`tp-polaroid__photo ${styles.photoBox}`}>
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={600}
                        height={720}
                        loading={idx < 8 ? undefined : 'lazy'}
                        sizes="(max-width: 767px) 44vw, (max-width: 1279px) 30vw, 22vw"
                        style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                      />
                    </span>
                    <span className="tp-polaroid__caption font-scrawl">
                      {item.caption}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className={styles.foot} data-reveal="true">
            <div className={styles.footTeddy}>
              <TeddyMascot pose="sit" facing="right" blinkDelay="1.2s" />
            </div>
            <div className={styles.footActions}>
              <Link href="/puppies" className="btn btn-primary">
                Meet available puppies
              </Link>
              <WhatsAppButton label="Enquire on WhatsApp" variant="whatsapp" />
            </div>
          </div>
        </div>
      </section>

      <PolaroidLightbox
        items={happyFamilyPolaroids}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </div>
  );
}
