'use client';

import React, { useMemo, useState } from 'react';
import { allFaqs } from '@/data/faqs';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import styles from './FAQ.module.css';

const PIN_COLORS = ['#e4a352', '#c2622b', '#1f6b45', '#2f6e9e', '#b8644a'];
const NOTE_TILTS = ['-1.2deg', '0.9deg', '-0.7deg', '1.3deg', '-1.4deg', '0.8deg'];

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const regex = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? <mark key={i}>{part}</mark> : <React.Fragment key={i}>{part}</React.Fragment>
      )}
    </>
  );
}

export function FAQClient() {
  const [query, setQuery] = useState('');
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allFaqs.map((item, idx) => ({ item, origIdx: idx }));
    return allFaqs
      .map((item, idx) => ({ item, origIdx: idx }))
      .filter(({ item }) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q));
  }, [query]);

  const toggleNote = (origIdx: number) => {
    setOpenIndices((prev) =>
      prev.includes(origIdx) ? prev.filter((i) => i !== origIdx) : [...prev, origIdx]
    );
  };

  const anyOpen = openIndices.length > 0;

  return (
    <div data-page="faq" className={`tp-page tp-scene tp-faqroom ${styles.room}`} data-tone="dark">
      <div className={`gutter ${styles.inner}`}>
        <header className={styles.hero}>
          <h1 className="font-plush text-giant" data-reveal="true">
            Questions &amp; answers
          </h1>
          <p className={`text-lede ${styles.lede}`} data-reveal="true">
            Can&apos;t find what you&apos;re looking for? Message us on WhatsApp — our
            team is available 24/7.
          </p>
        </header>

        <div className={`tp-notes ${styles.notes}`} data-open={anyOpen ? 'true' : undefined}>
          {/* Sticky left search sidebar */}
          <aside className={`tp-notes__side ${styles.side}`}>
            <label htmlFor="faq-search" className={`font-scrawl tp-notes__label ${styles.label}`}>
              sniff out a question
            </label>

            <div className={`tp-notes__search ${styles.searchWrap}`}>
              <svg viewBox="0 0 24 24" className={`tp-notes__lens ${styles.lens}`} aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="vaccines, Korea, Dubai, delivery…"
              />
            </div>

            <p className={`tp-notes__count ${styles.count}`}>
              {filtered.length} {filtered.length === 1 ? 'note' : 'notes'} on the board
            </p>

            <div className={`tp-notes__teddy ${styles.teddy}`}>
              <div className={`tp-notes__bubble font-plush ${styles.bubble}`} aria-hidden="true">
                <span className={`tp-notes__q ${styles.bubbleQ}`}>?</span>
                <span className={`tp-notes__a ${styles.bubbleA}`}>!</span>
              </div>
              <TeddyMascot pose="tilt" facing="right" blinkDelay="1.4s" />
            </div>

            <div className={`tp-notes__ask ${styles.askWrap}`}>
              <WhatsAppButton label="Ask your own question" variant="whatsapp" />
            </div>
          </aside>

          {/* Corkboard with pinned sticky notes */}
          <div className={`tp-notes__board ${styles.board}`}>
            {filtered.length === 0 ? (
              <div className={`tp-note tp-note--empty ${styles.noteEmpty}`}>
                <p className="font-plush text-big">Nothing pinned matches that</p>
                <p className={styles.emptySub}>
                  Try another word or ask us directly on WhatsApp — we answer 24/7.
                </p>
              </div>
            ) : (
              <ul className={`tp-notes__list ${styles.list}`}>
                {filtered.map(({ item, origIdx }, idx) => {
                  const isOpen = openIndices.includes(origIdx);
                  return (
                    <li
                      key={item.q}
                      className={`tp-note ${styles.note}`}
                      data-unfolded={isOpen ? 'true' : undefined}
                      style={
                        {
                          '--pin': PIN_COLORS[origIdx % PIN_COLORS.length],
                          '--tilt': NOTE_TILTS[origIdx % NOTE_TILTS.length],
                          '--i': idx,
                        } as React.CSSProperties
                      }
                    >
                      <span className={`tp-note__pin ${styles.pin}`} aria-hidden="true" />
                      <h2 className={`tp-note__q ${styles.noteHeading}`}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${origIdx}`}
                          onClick={() => toggleNote(origIdx)}
                        >
                          <span>
                            <Highlight text={item.q} query={query} />
                          </span>
                          <span className={`tp-note__chevron ${styles.chevron}`} aria-hidden="true" />
                        </button>
                      </h2>
                      <div id={`faq-panel-${origIdx}`} className={`tp-note__answer ${styles.answer}`}>
                        <div className={`tp-note__flap ${styles.flap}`}>
                          <p>
                            <Highlight text={item.a} query={query} />
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
