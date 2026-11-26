'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ScallopEdge } from '@/components/ScallopEdge/ScallopEdge';
import { PawIcon } from '@/components/PawIcon/PawIcon';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import styles from './IntroCurtain.module.css';

const CURTAIN_PRINTS = [
  { left: '18%', top: '6px', rot: '14deg', delay: '0.16s' },
  { left: '27%', top: '-4px', rot: '6deg', delay: '0.28s' },
  { left: '36%', top: '7px', rot: '18deg', delay: '0.40s' },
  { left: '45%', top: '-3px', rot: '4deg', delay: '0.52s' },
  { left: '54%', top: '6px', rot: '16deg', delay: '0.64s' },
];

export function IntroCurtain() {
  const [removed, setRemoved] = useState(false);
  const curtainRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setRemoved(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setRemoved(true);
    }, 1150);

    return () => window.clearTimeout(timer);
  }, []);

  if (removed) return null;

  return (
    <div
      ref={curtainRef}
      className={`tp-curtain ${styles.curtain}`}
      data-state="intro"
      aria-hidden="true"
    >
      <div className={`tp-curtain__blanket ${styles.blanket}`}>
        <ScallopEdge
          variant="scallop"
          fill="#fbe3b4"
          className={`${styles.edge} ${styles.edgeTop}`}
        />

        <div className={`tp-curtain__stage ${styles.stage}`}>
          <div className={`tp-curtain__prints ${styles.prints}`}>
            {CURTAIN_PRINTS.map((p, idx) => (
              <PawIcon
                key={idx}
                className={`tp-curtain__print ${styles.print}`}
                style={
                  {
                    left: p.left,
                    top: p.top,
                    rotate: p.rot,
                    animationDelay: p.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <div className={`tp-curtain__runner ${styles.runner}`}>
            <TeddyMascot pose="run" facing="right" interactive={false} />
          </div>

          <p className={`tp-curtain__note font-scrawl ${styles.note}`}>
            every puppy is family
          </p>
        </div>

        <ScallopEdge
          variant="scallop"
          fill="#fbe3b4"
          className={`${styles.edge} ${styles.edgeBottom}`}
        />
      </div>
    </div>
  );
}
