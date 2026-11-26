'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { homePolaroids, type PolaroidItem } from '@/data/polaroids';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { PolaroidLightbox } from '@/components/PolaroidLightbox/PolaroidLightbox';
import styles from './PhotoWall.module.css';

function PolaroidTapes({ item }: { item: PolaroidItem }) {
  if (item.tape === 'both') {
    return (
      <>
        <span
          className={`tp-tape tp-tape--tl`}
          style={{ '--tape': item.tapeColor } as React.CSSProperties}
          aria-hidden="true"
        />
        <span
          className={`tp-tape tp-tape--tr`}
          style={{ '--tape': item.tapeColor2 ?? item.tapeColor } as React.CSSProperties}
          aria-hidden="true"
        />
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
    <span
      className={`tp-tape ${modClass}`}
      style={{ '--tape': item.tapeColor } as React.CSSProperties}
      aria-hidden="true"
    />
  );
}

export function PhotoWall() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <section
      className={`tp-scene tp-dusk ${styles.dusk}`}
      data-pup-scene="true"
      data-tone="dark"
      aria-labelledby="families-title"
      style={
        {
          '--sky-top': '#a65a30',
          '--sky-bottom': '#4d2b19',
        } as React.CSSProperties
      }
    >
      <div className={`tp-dusk__sky gutter ${styles.sky}`}>
        <div className={styles.head}>
          <h2 id="families-title" className="font-plush text-huge">
            Happy families &amp; puppies
          </h2>
          <p className={`text-lede ${styles.subtext}`}>
            We are truly honored to see our puppies become cherished members of
            loving families. These heartwarming moments have been shared by our
            valued clients who welcomed a Teddy Pup into their homes and hearts.
          </p>
        </div>

        <figure className={`tp-dusk__note ${styles.note}`}>
          <blockquote>
            “TeddyPups truly made our dream a reality. They supported us at
            every step of the import journey. Our Maltipoo arrived healthy,
            cheerful, and absolutely perfect. Having 24/7 support throughout the
            process gave us complete peace of mind.”
          </blockquote>
          <figcaption className={`font-scrawl ${styles.cite}`}>
            — Sarah M., Dubai, UAE
          </figcaption>
        </figure>
      </div>

      <div className={`tp-photowall ${styles.photowall}`}>
        <div className={`tp-photowall__wall ${styles.wall}`}>
          <ul className={`tp-photowall__prints ${styles.prints}`}>
            {homePolaroids.map((item, idx) => (
              <li
                key={item.src}
                data-reveal="true"
                style={
                  {
                    '--tilt': item.tilt,
                    '--d': `${idx * 65}ms`,
                  } as React.CSSProperties
                }
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={styles.printBtn}
                  aria-label={`View photo: ${item.caption}`}
                >
                  <span className={`tp-polaroid ${styles.polaroid}`}>
                    <PolaroidTapes item={item} />
                    <span className={`tp-polaroid__photo ${styles.photoBox}`}>
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 639px) 42vw, (max-width: 1023px) 28vw, 18vw"
                        style={{ objectFit: 'cover' }}
                      />
                    </span>
                    <span className={`tp-polaroid__caption font-scrawl ${styles.caption}`}>
                      {item.caption}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className={`tp-facade__ground ${styles.facadeGround}`}>
            <div className={`tp-lamp ${styles.lamp}`} aria-hidden="true">
              <span className={`tp-lamp__light ${styles.lampLight}`} />
            </div>

            <div className={`tp-facade__door ${styles.facadeDoor}`} aria-hidden="true" />

            <div className={`tp-dusk__teddy ${styles.duskTeddy}`}>
              <TeddyMascot pose="sit" facing="left" blinkDelay="1.8s" />
            </div>

            <div className={`tp-facade__cta ${styles.facadeCta}`}>
              <Link href="/happy-families" className="btn btn-primary">
                See every happy family
              </Link>
            </div>
          </div>
        </div>
        <div className={`tp-street__pavement ${styles.pavement}`} aria-hidden="true" />
      </div>

      <PolaroidLightbox
        items={homePolaroids}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </section>
  );
}
