'use client';

import React, { useEffect, useState } from 'react';
import { TeddySVG } from './TeddySVG';
import styles from './TeddyMascot.module.css';

export type TeddyPose = 'run' | 'peek' | 'sit' | 'tilt' | 'snug' | 'bow';

const BARK_LINES = [
  'woof!',
  'every puppy is family',
  'pet me!',
  'find a friend?',
  'wiggle wiggle!',
];

interface TeddyMascotProps {
  pose?: TeddyPose;
  facing?: 'left' | 'right';
  blinkDelay?: string;
  className?: string;
  interactive?: boolean;
  label?: string;
}

export function TeddyMascot({
  pose = 'sit',
  facing = 'right',
  blinkDelay = '0s',
  className = '',
  interactive = true,
  label = 'Teddy, the TeddyPups puppy',
}: TeddyMascotProps) {
  const [excited, setExcited] = useState(false);
  const [bubbleIdx, setBubbleIdx] = useState<number | null>(null);
  const [heartId, setHeartId] = useState(0);

  useEffect(() => {
    if (!excited) return;
    const t = window.setTimeout(() => {
      setExcited(false);
      setBubbleIdx(null);
    }, 1800);
    return () => window.clearTimeout(t);
  }, [excited]);

  const handlePet = () => {
    if (!interactive || pose === 'run') return;
    setBubbleIdx((prev) =>
      prev === null ? Math.floor(Math.random() * BARK_LINES.length) : (prev + 1) % BARK_LINES.length
    );
    setHeartId((n) => n + 1);
    setExcited(true);
  };

  return (
    <div
      className={`pup-stop ${styles.stop} ${className}`.trim()}
      data-pose={pose}
      data-facing={facing}
    >
      <div
        className={`pup-buddy ${styles.buddy}`}
        data-pose={pose}
        data-facing={facing}
        data-excited={excited ? 'true' : undefined}
        data-interactive={interactive && pose !== 'run' ? 'true' : undefined}
        onClick={handlePet}
        onKeyDown={(e) => {
          if (interactive && pose !== 'run' && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            handlePet();
          }
        }}
        role={interactive && pose !== 'run' ? 'button' : undefined}
        tabIndex={interactive && pose !== 'run' ? 0 : undefined}
        aria-label={interactive && pose !== 'run' ? `${label} (tap to pet)` : undefined}
      >
        <TeddySVG blinkDelay={blinkDelay} className={styles.svg} />
        {interactive && pose !== 'run' && (
          <>
            <span
              aria-hidden="true"
              className={`${styles.bubble} font-scrawl`}
              data-show={bubbleIdx !== null ? 'true' : 'false'}
            >
              {bubbleIdx !== null ? BARK_LINES[bubbleIdx] : ''}
            </span>
            {heartId > 0 && (
              <span key={heartId} aria-hidden="true" className={styles.heart}>
                ♥
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
}
