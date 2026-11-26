'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { puppies } from '@/data/puppies';
import { PawIcon } from '@/components/PawIcon/PawIcon';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import styles from './Contact.module.css';

export function ContactForm() {
  const [phase, setPhase] = useState<'writing' | 'sealing' | 'posting' | 'sent'>('writing');
  const [errors, setErrors] = useState<string[]>([]);
  const [senderName, setSenderName] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const trap = String(data.get('website') ?? '').trim();

    if (trap) return;

    const errs: string[] = [];
    if (name.length < 2) errs.push('Please share your name.');
    if (phone.length < 5) errs.push('Please include a phone or WhatsApp number.');

    if (errs.length > 0) {
      setErrors(errs);
      return;
    }

    setErrors([]);
    setSenderName(name);
    setPhase('sealing');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPhase('sent');
      return;
    }

    window.setTimeout(() => setPhase('posting'), 550);
    window.setTimeout(() => setPhase('sent'), 1550);
  };

  return (
    <div data-page="contact" className={`tp-page ${styles.page}`}>
      <div className={`gutter ${styles.inner}`}>
        <header className={styles.hero}>
          <h1 className="font-plush text-giant" data-reveal="true">
            Get in touch with us
          </h1>
          <p className={`text-lede ${styles.lede}`} data-reveal="true">
            Have questions about our puppies or adoption process? Fill out the form,
            and our team will get back to you promptly. Whether ready to adopt or
            just seeking info, we&apos;d love to hear from you!
          </p>
        </header>

        <div className={styles.grid}>
          {/* Letter Column */}
          <div className={styles.letterCol}>
            <div className={`tp-post ${styles.post}`} data-phase={phase}>
              {phase !== 'sent' ? (
                <form noValidate onSubmit={handleSubmit} className={`tp-letterform ${styles.letterform}`}>
                  <span aria-hidden="true" className={`tp-letter__stamp ${styles.stamp}`}>
                    <PawIcon className={styles.stampPaw} />
                  </span>

                  <p className={`font-scrawl ${styles.greeting}`}>Dear TeddyPups,</p>

                  <p className={styles.line}>
                    my name is{' '}
                    <span className={styles.blank} style={{ '--size': '16ch' } as React.CSSProperties}>
                      <input
                        aria-label="Your name (required)"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={80}
                        name="name"
                        aria-invalid={errors.some((e) => e.includes('name')) ? 'true' : undefined}
                      />
                    </span>
                    , and you can reach me on{' '}
                    <span className={styles.blank} style={{ '--size': '15ch' } as React.CSSProperties}>
                      <input
                        aria-label="Phone or WhatsApp number with country code (required)"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        placeholder="+971 50 123 4567"
                        name="phone"
                        aria-invalid={errors.some((e) => e.includes('phone')) ? 'true' : undefined}
                      />
                    </span>{' '}
                    or by email at{' '}
                    <span className={styles.blank} style={{ '--size': '20ch' } as React.CSSProperties}>
                      <input
                        aria-label="Email (optional)"
                        type="email"
                        autoComplete="email"
                        placeholder="optional"
                        name="email"
                      />
                    </span>
                    .
                  </p>

                  <p className={styles.line}>
                    I live in{' '}
                    <span className={styles.blank} style={{ '--size': '13ch' } as React.CSSProperties}>
                      <input
                        aria-label="Your area (optional)"
                        autoComplete="address-level2"
                        maxLength={80}
                        placeholder="e.g. Dubai Marina"
                        name="area"
                      />
                    </span>
                    , and I&apos;m curious about{' '}
                    <span className={`${styles.blank} ${styles.blankSelect}`}>
                      <label htmlFor="contact-puppy-select" className="sr-only">
                        Puppy you&apos;re interested in (optional)
                      </label>
                      <select id="contact-puppy-select" name="puppyId" defaultValue="">
                        <option value="">any puppy (not sure yet)</option>
                        {puppies.map((p) => (
                          <option key={p.slug} value={p.slug}>
                            {p.displayName} ({p.breed !== p.displayName ? `${p.breed}, ` : ''}{p.genderLabel})
                          </option>
                        ))}
                      </select>
                    </span>
                    .
                  </p>

                  <label htmlFor="contact-message" className="sr-only">
                    Your message (optional)
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    maxLength={2000}
                    placeholder="Anything else you'd like to tell us…"
                    className={styles.noteArea}
                  />

                  <div aria-hidden="true" className={styles.honeypot}>
                    <label>
                      Website
                      <input tabIndex={-1} autoComplete="off" name="website" defaultValue="" />
                    </label>
                  </div>

                  {errors.length > 0 && (
                    <div role="alert" className={styles.alert}>
                      <p className="font-scrawl">Oops — a quick detail is missing:</p>
                      <ul>
                        {errors.map((err) => (
                          <li key={err}>{err}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className={styles.sign}>
                    <p className="font-scrawl">with love, a future puppy parent</p>
                    <button type="submit" className="btn btn-primary" disabled={phase !== 'writing'}>
                      Post my letter
                    </button>
                  </div>
                </form>
              ) : (
                <div className={styles.sentCard} role="status">
                  <svg viewBox="0 0 120 120" className={styles.sentBoxSvg} aria-hidden="true">
                    <rect x="26" y="42" width="68" height="62" rx="14" fill="#a24a1a" stroke="#2a170e" strokeWidth="4" />
                    <rect x="38" y="56" width="44" height="10" rx="4" fill="#2a170e" />
                    <path d="M98 48 V18 H114 V30 H98" fill="#fbe3b4" stroke="#2a170e" strokeWidth="3.5" strokeLinejoin="round" />
                  </svg>
                  <p className="font-plush text-big">Letter posted!</p>
                  <p className={styles.sentText}>
                    Thank you{senderName ? `, ${senderName}` : ''}! Our Downtown Dubai
                    concierge team has your note and will reach out shortly.
                  </p>
                  <div className={styles.sentActions}>
                    <button type="button" onClick={() => setPhase('writing')} className="btn btn-ghost">
                      Write another letter
                    </button>
                    <WhatsAppButton label="Message on WhatsApp" variant="whatsapp" />
                  </div>
                </div>
              )}

              {(phase === 'sealing' || phase === 'posting') && (
                <div className={styles.postScene} aria-hidden="true">
                  <svg viewBox="0 0 140 90" className={styles.envelope}>
                    <rect x="6" y="14" width="128" height="70" rx="10" fill="#fffdf8" stroke="#2a170e" strokeWidth="4" />
                    <path d="M8 16 L70 54 L132 16" fill="#fbe3b4" stroke="#2a170e" strokeWidth="4" strokeLinejoin="round" className={styles.envFlap} />
                  </svg>
                  <svg viewBox="0 0 140 120" className={styles.postBox}>
                    <rect x="22" y="34" width="96" height="82" rx="16" fill="#a24a1a" stroke="#2a170e" strokeWidth="4" />
                    <rect x="36" y="52" width="68" height="10" rx="4" fill="#2a170e" />
                    <path d="M118 48 V12 H134 V26 H118" fill="#f2be6b" stroke="#2a170e" strokeWidth="3.5" className={styles.postFlag} />
                  </svg>
                </div>
              )}
            </div>

            <div className={styles.letterTeddy}>
              <TeddyMascot pose="sit" facing="left" label="Teddy, waiting for your letter" />
            </div>
          </div>

          {/* Direct contact + Visit Showroom */}
          <div className={styles.infoCol}>
            <div className={`tp-paper ${styles.directCard}`}>
              <ul className={styles.directList}>
                <li>
                  <span className="font-scrawl text-toffee-ink">WhatsApp</span>
                  <WhatsAppButton label="+971 50 000 0000" variant="whatsapp" />
                </li>
                <li>
                  <span className="font-scrawl text-toffee-ink">call us</span>
                  <a href="tel:+971500000000" className="font-plush text-big link-ink">
                    +971 50 000 0000
                  </a>
                </li>
                <li>
                  <span className="font-scrawl text-toffee-ink">email</span>
                  <a href="mailto:info@teddypups.ae" className="link-ink">
                    info@teddypups.ae
                  </a>
                </li>
              </ul>
            </div>

            <div className={`tp-shopfront ${styles.shopfront}`}>
              <div className={styles.visitCard}>
                <div>
                  <h2 id="visit-title" className={`font-plush ${styles.visitTitle}`}>
                    Visit us in Downtown Dubai
                  </h2>
                  <p className={styles.visitText}>
                    Step into our Downtown Dubai showroom and experience the joy of
                    choosing your puppy face-to-face.
                  </p>
                  <p className={styles.visitAddr}>
                    <PawIcon className={styles.addrPaw} />
                    <span>Downtown Dubai, United Arab Emirates</span>
                  </p>
                  <a
                    href="https://maps.google.com/?q=Downtown+Dubai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn btn-ghost ${styles.mapsBtn}`}
                  >
                    Open in Google Maps
                  </a>
                </div>

                <figure className={styles.visitPhoto}>
                  <Image
                    src="/media/FHyoHcIosLZE/60f6e7e00a/27b888_323008bb0f6a41d4bde2a0da7206cd98f000.jpg"
                    alt="The apricot teddy bear puppy from our showroom, held up to say hello"
                    fill
                    loading="lazy"
                    sizes="14rem"
                    style={{ objectFit: 'cover', objectPosition: '54.3% 48.3%' }}
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
