'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { puppies } from '@/data/puppies';
import { PuppyDoor } from '@/components/PuppyDoor/PuppyDoor';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import styles from './MeetSection.module.css';

export function MeetSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLOListElement | null>(null);
  const [pinned, setPinned] = useState(false);
  const [openDoors, setOpenDoors] = useState<number[]>([0]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mq = window.matchMedia('(min-width: 1024px)');

    const update = () => {
      const usePin = mq.matches && !reduced;
      setPinned(usePin);
      const pinEl = pinRef.current;
      const trackEl = trackRef.current;
      const secEl = sectionRef.current;
      if (!pinEl || !trackEl || !secEl) return;

      if (!usePin) {
        pinEl.style.height = '';
        trackEl.style.transform = '';
        secEl.style.setProperty('--floor-x', '0px');
      } else {
        const maxTravel = Math.max(0, trackEl.scrollWidth - window.innerWidth);
        pinEl.style.height = `${window.innerHeight + maxTravel}px`;

        const rect = pinEl.getBoundingClientRect();
        const total = Math.max(1, pinEl.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / total));
        const x = progress * maxTravel;

        trackEl.style.transform = `translate3d(${-x}px, 0, 0)`;
        secEl.style.setProperty('--floor-x', `${-x}px`);
      }

      // Open each arched door as it sweeps into view
      const children = Array.from(trackEl.children);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const nextOpen: number[] = [];
      children.forEach((child, idx) => {
        if (idx >= puppies.length) return;
        const r = child.getBoundingClientRect();
        const visibleX = r.left < vw * 0.82 && r.right > vw * 0.05;
        const visibleY = r.top < vh * 0.9 && r.bottom > vh * 0.05;
        if (idx === 0 || (visibleX && visibleY)) {
          nextOpen.push(idx);
        }
      });

      setOpenDoors((prev) => {
        const merged = Array.from(new Set([...prev, ...nextOpen]));
        if (merged.length === prev.length) return prev;
        return merged;
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`tp-scene tp-meet ${styles.meet}`}
      data-pup-scene="true"
      data-tone="light"
      data-pinned={pinned ? 'true' : undefined}
      aria-labelledby="meet-title"
      style={
        {
          '--sky-top': '#fff1d8',
          '--sky-bottom': '#fbe3b4',
        } as React.CSSProperties
      }
    >
      <div ref={pinRef} data-pin-range="true" className={styles.pinRange}>
        <div className={`tp-meet__stage ${styles.stage}`}>
          <header className={`tp-meet__head gutter ${styles.head}`}>
            <div>
              <h2 id="meet-title" className="font-plush text-huge">
                Meet the pups
              </h2>
              <p className={`text-lede ${styles.subtext}`}>
                Real puppies, real photos, looking for their families right now.
              </p>
            </div>
            <Link href="/puppies" className="btn btn-primary shrink-0">
              See all available puppies
            </Link>
          </header>

          <div className={`tp-meet__hall ${styles.hall}`}>
            <ol
              ref={trackRef}
              className={`tp-meet__track ${styles.track}`}
              aria-label="Puppies looking for a family"
            >
              {puppies.map((puppy, idx) => (
                <PuppyDoor
                  key={puppy.slug}
                  puppy={puppy}
                  defaultOpen={openDoors.includes(idx)}
                />
              ))}
              <PuppyDoor isAllCard />
            </ol>

            <div className={`tp-meet__floor ${styles.floor}`} aria-hidden="true" />
            <div className={`tp-meet__teddy ${styles.teddy}`}>
              <TeddyMascot pose="sit" facing="right" blinkDelay="1.1s" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
