import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { puppies } from '@/data/puppies';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import styles from './HomeHouse.module.css';

export function HomeHouse() {
  const maxPuppy = puppies[0];

  return (
    <section
      className={`tp-scene tp-home ${styles.home}`}
      data-pup-scene="true"
      data-tone="dark"
      aria-labelledby="cta-title"
      style={
        {
          '--sky-top': '#2f1a10',
          '--sky-bottom': '#24130b',
        } as React.CSSProperties
      }
    >
      <div className={`tp-home__copy gutter ${styles.copy}`}>
        <h2 id="cta-title" className={`font-plush text-huge ${styles.title}`}>
          Ready to meet your new best friend?
        </h2>
        <p className={styles.lede}>
          Bring home a healthy, happy teacup or designer puppy with expert guidance
          every step of the way. We help you find the right match and ensure a
          smooth, safe delivery across the UAE.
        </p>
      </div>

      <div className={`tp-house ${styles.house}`}>
        <span aria-hidden="true" className={`${styles.plant} ${styles.plantLeft}`} />
        <span aria-hidden="true" className={styles.lamp} />

        <div className={styles.doorway}>
          <span className={styles.inside}>
            <Image
              src={maxPuppy.image}
              alt={`${maxPuppy.displayName}, waiting inside`}
              fill
              loading="lazy"
              sizes="16rem"
              style={{
                objectFit: 'cover',
                objectPosition: `${maxPuppy.imgPosition.x} ${maxPuppy.imgPosition.y}`,
                backgroundColor: maxPuppy.imgBgColor,
              }}
            />
          </span>
          <span aria-hidden="true" className={styles.door}>
            <span className={styles.peep} />
            <span className={styles.knob} />
          </span>
        </div>

        <span aria-hidden="true" className={`${styles.plant} ${styles.plantRight}`} />
        <span aria-hidden="true" className={`font-scrawl ${styles.mat}`}>
          welcome home
        </span>

        <div className={styles.teddyWrap}>
          <TeddyMascot
            pose="bow"
            facing="right"
            blinkDelay="0.8s"
            label="Teddy welcoming you home"
          />
        </div>
      </div>

      <div className={`gutter ${styles.actions}`}>
        <WhatsAppButton label="Enquire on WhatsApp" variant="whatsapp" />
        <Link href="/contact" className="btn btn-ghost">
          Visit &amp; contact
        </Link>
      </div>
    </section>
  );
}
