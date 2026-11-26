import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Puppy } from '@/data/puppies';
import { PawIcon } from '@/components/PawIcon/PawIcon';
import styles from './PuppyDoor.module.css';

interface PuppyDoorProps {
  puppy?: Puppy;
  isAllCard?: boolean;
  defaultOpen?: boolean;
}

export function PuppyDoor({ puppy, isAllCard = false, defaultOpen = false }: PuppyDoorProps) {
  if (isAllCard) {
    return (
      <li className={`tp-door tp-door--all ${styles.door} ${styles.doorAll}`}>
        <Link href="/puppies" className={`tp-door__link ${styles.link}`}>
          <span className={`tp-door__frame tp-door__frame--all ${styles.frame} ${styles.frameAll}`}>
            <span className={`font-plush tp-door__all ${styles.allLabel}`}>
              See all available puppies
            </span>
          </span>
        </Link>
      </li>
    );
  }

  if (!puppy) return null;

  const metaParts = [puppy.breed !== puppy.displayName ? puppy.breed : '', puppy.genderLabel, puppy.age, puppy.hasVideo ? 'with video' : '']
    .filter(Boolean)
    .join(', ');

  return (
    <li
      className={`tp-door ${styles.door}`}
      data-open={defaultOpen ? 'true' : undefined}
    >
      <Link
        href={`/puppies/${puppy.slug}`}
        className={`tp-door__link ${styles.link}`}
        style={{ '--door': puppy.doorColor } as React.CSSProperties}
      >
        <span className={`tp-door__plate ${styles.plate}`}>
          <span className={`font-plush tp-door__name ${styles.name}`}>{puppy.displayName}</span>
          <span className={`tp-door__meta ${styles.meta}`}>{metaParts}</span>
        </span>

        <span className={`tp-door__frame ${styles.frame}`}>
          <span className={`tp-door__room ${styles.room}`}>
            <Image
              src={puppy.image}
              alt={puppy.alt}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 15rem, 44vw"
              style={{
                objectFit: 'cover',
                objectPosition: `${puppy.imgPosition.x} ${puppy.imgPosition.y}`,
                backgroundColor: puppy.imgBgColor,
              }}
            />
          </span>

          <span className={`tp-door__way ${styles.way}`} aria-hidden="true">
            <span className={`tp-door__leaf ${styles.leaf}`}>
              <PawIcon className={`tp-door__peephole ${styles.peephole}`} />
              <span className={`tp-door__knob ${styles.knob}`} />
            </span>
          </span>

          <span className={`tp-door__tag font-scrawl ${styles.tag}`}>Available</span>
        </span>
      </Link>
    </li>
  );
}
