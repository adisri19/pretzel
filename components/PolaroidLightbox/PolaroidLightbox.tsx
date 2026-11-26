'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import type { PolaroidItem } from '@/data/polaroids';
import styles from './PolaroidLightbox.module.css';

interface PolaroidLightboxProps {
  items: PolaroidItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function PolaroidLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: PolaroidLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    // Light-dismiss bounds fallback for browsers without closedby="any"
    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const card = dialog.querySelector<HTMLElement>(`.${styles.card}`);
        if (!card) return false;
        const r = card.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback();
    };
  }, [onClose]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length, onChangeIndex]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Family puppy memory preview"
      className={styles.dialog}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {current && activeIndex !== null && (
        <div className={styles.card}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo"
            className={styles.closeBtn}
          >
            ✕
          </button>

          <div className={styles.mediaWrap}>
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 768px) 92vw, 680px"
              style={{ objectFit: 'contain' }}
            />
          </div>

          <div className={styles.bar}>
            <p className={`font-scrawl ${styles.caption}`}>{current.caption}</p>
            <div className={styles.navBtns}>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                className={styles.navBtn}
                aria-label="Previous photo"
              >
                ‹
              </button>
              <span className={styles.counter}>
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                className={styles.navBtn}
                aria-label="Next photo"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
