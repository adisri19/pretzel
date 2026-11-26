'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Puppy } from '@/data/puppies';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { WhatsAppButton, WHATSAPP_URL } from '@/components/WhatsAppButton/WhatsAppButton';
import { PawIcon } from '@/components/PawIcon/PawIcon';
import styles from './PuppyDetail.module.css';

interface PuppyDetailClientProps {
  puppy: Puppy;
  prevPuppy: Puppy;
  nextPuppy: Puppy;
}

export function PuppyDetailClient({
  puppy,
  prevPuppy,
  nextPuppy,
}: PuppyDetailClientProps) {
  const photos = puppy.gallery.length > 0 ? puppy.gallery : [puppy.image];
  const [activeIdx, setActiveIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [scrollProg, setScrollProg] = useState(0.15);
  const lightboxRef = useRef<HTMLDialogElement | null>(null);
  const storyRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = storyRef.current;
      if (!el) return;
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const rect = el.getBoundingClientRect();
      const prog = Math.min(1, Math.max(0.08, (-rect.top + window.innerHeight * 0.25) / total));
      setScrollProg(prog);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const prevPhoto = () =>
    setActiveIdx((i) => (i - 1 + photos.length) % photos.length);
  const nextPhoto = () =>
    setActiveIdx((i) => (i + 1) % photos.length);

  const openLightbox = () => {
    lightboxRef.current?.showModal();
  };

  const closeLightbox = () => {
    lightboxRef.current?.close();
  };

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let downOutside = false;
      const isOutside = (e: PointerEvent) => {
        const inner = dialog.querySelector<HTMLElement>(`.${styles.lightboxInner}`);
        if (!inner) return false;
        const r = inner.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        downOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (downOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    if (name.length < 2 || phone.length < 5) {
      setFormError('Please enter your name and phone or WhatsApp number.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const waPuppyUrl = `https://wa.me/971500000000?text=${encodeURIComponent(
    `Hi TeddyPups, I'd like to enquire about ${puppy.name} (${puppy.breed}).`
  )}`;

  const genderDisplay =
    puppy.genderLabel.charAt(0).toUpperCase() + puppy.genderLabel.slice(1);

  return (
    <article
      ref={storyRef}
      className={styles.storybook}
      style={{
        background: `linear-gradient(180deg, color-mix(in oklab, ${puppy.imgBgColor} 22%, #fffdf8) 0, #fffdf8 80%)`,
      }}
    >
      <div className={styles.ribbon} aria-hidden="true">
        <div className={styles.ribbonTrack}>
          <span
            className={styles.ribbonBand}
            style={{ transform: `scaleY(${scrollProg})` }}
          />
        </div>
      </div>
      <div className={`gutter ${styles.container}`}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/puppies" className={styles.crumbLink}>
            Available puppies
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{puppy.name}</span>
        </nav>

        <p className={styles.chapter}>
          <span aria-hidden="true" className={`font-plush ${styles.chapterNum}`}>
            1
          </span>
          <span className="font-scrawl">hello, it’s me</span>
        </p>

        <div className={styles.heroGrid}>
          {/* Left: Gallery */}
          <div className={styles.galleryCol}>
            <div className={styles.storypage}>
              <button
                type="button"
                onClick={openLightbox}
                className={styles.mainPhotoBtn}
                aria-label={`Open ${puppy.name}, photo ${activeIdx + 1} of ${photos.length} full screen`}
              >
                <Image
                  src={photos[activeIdx]}
                  alt={`${puppy.name}, ${puppy.genderLabel} ${puppy.breed} puppy — photo ${activeIdx + 1}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 92vw"
                  style={{
                    objectFit: 'cover',
                    objectPosition: `${puppy.imgPosition.x} ${puppy.imgPosition.y}`,
                    backgroundColor: puppy.imgBgColor,
                  }}
                />
              </button>

              {photos.length > 1 && (
                <div className={styles.galleryControls}>
                  <button
                    type="button"
                    onClick={prevPhoto}
                    aria-label="Previous photo"
                    className={styles.galBtn}
                  >
                    ‹
                  </button>
                  <span className={styles.galCount}>
                    {activeIdx + 1} / {photos.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label="Next photo"
                    className={styles.galBtn}
                  >
                    ›
                  </button>
                </div>
              )}
            </div>

            {photos.length > 1 && (
              <ul className={styles.thumbs} aria-label={`All photos of ${puppy.name}`}>
                {photos.map((src, idx) => (
                  <li key={src} className={styles.thumbItem}>
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`${puppy.name}, photo ${idx + 1} of ${photos.length}`}
                      aria-current={activeIdx === idx ? 'true' : 'false'}
                      className={`${styles.thumbBtn} ${
                        activeIdx === idx ? styles.thumbBtnActive : ''
                      }`}
                    >
                      <Image
                        src={src}
                        alt={`${puppy.name} thumbnail ${idx + 1}`}
                        fill
                        loading="lazy"
                        sizes="96px"
                        style={{
                          objectFit: 'cover',
                          objectPosition: `${puppy.imgPosition.x} ${puppy.imgPosition.y}`,
                        }}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {puppy.videos && puppy.videos.length > 0 && (
              <div className={styles.videosWrap}>
                <p className={`font-scrawl ${styles.videosTitle}`}>
                  watch {puppy.displayName} in motion
                </p>
                <div className={styles.videosGrid}>
                  {puppy.videos.map((vUrl, vIdx) => (
                    <video
                      key={vUrl}
                      src={vUrl}
                      poster={puppy.image}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={`${puppy.displayName} video clip ${vIdx + 1}`}
                      className={styles.videoPlayer}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Fullscreen Lightbox Dialog */}
            <dialog
              ref={lightboxRef}
              aria-label={`${puppy.name} full-screen photo viewer`}
              className={styles.lightbox}
              {...({ closedby: 'any' } as Record<string, string>)}
            >
              <div className={styles.lightboxInner}>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo viewer"
                  className={styles.lightboxClose}
                >
                  ✕
                </button>
                <div className={styles.lightboxImgWrap}>
                  <Image
                    src={photos[activeIdx]}
                    alt={`${puppy.name}, ${puppy.breed} full view`}
                    fill
                    sizes="90vw"
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                {photos.length > 1 && (
                  <div className={styles.lightboxNav}>
                    <button type="button" onClick={prevPhoto} aria-label="Previous photo" className={styles.galBtn}>
                      ‹
                    </button>
                    <span>
                      {activeIdx + 1} / {photos.length}
                    </span>
                    <button type="button" onClick={nextPhoto} aria-label="Next photo" className={styles.galBtn}>
                      ›
                    </button>
                  </div>
                )}
              </div>
            </dialog>
          </div>

          {/* Right: Sticky Nameplate Tag */}
          <div className={styles.infoCol}>
            <div className={styles.tagCard}>
              <span className={styles.tagRing} aria-hidden="true" />
              <div className={styles.tagTeddy}>
                <TeddyMascot pose="peek" facing="right" blinkDelay="0.8s" />
              </div>

              <span className={styles.chip}>
                <PawIcon className={styles.chipPaw} />
                {puppy.available ? 'Available' : 'Already gone home'}
              </span>

              <h1 className={`font-plush ${styles.pupTitle}`}>{puppy.name}</h1>
              <p className={styles.pupBreed}>{puppy.breed}</p>
              {puppy.description && (
                <p className={styles.pupDesc}>{puppy.description}</p>
              )}

              <dl className={styles.specs}>
                <div>
                  <dt className="font-scrawl">Breed</dt>
                  <dd>{puppy.breed}</dd>
                </div>
                <div>
                  <dt className="font-scrawl">Boy or girl</dt>
                  <dd>{genderDisplay}</dd>
                </div>
                <div>
                  <dt className="font-scrawl">Age</dt>
                  <dd>{puppy.age}</dd>
                </div>
                <div>
                  <dt className="font-scrawl">Where</dt>
                  <dd>{puppy.where}</dd>
                </div>
              </dl>

              <div className={styles.tagActions}>
                <WhatsAppButton
                  label={`Ask about ${puppy.name} on WhatsApp`}
                  href={puppy.available ? waPuppyUrl : WHATSAPP_URL}
                />
                <a href={`#enquire-${puppy.slug}`} className="btn btn-ghost">
                  Send an enquiry
                </a>
              </div>
            </div>

            <div className={styles.promisePaper}>
              <p className={styles.chapter}>
                <span aria-hidden="true" className={`font-plush ${styles.chapterNum}`}>
                  2
                </span>
                <span className="font-scrawl">what comes with {puppy.name}</span>
              </p>
              <h2 className="font-plush" style={{ marginTop: '0.35rem', fontSize: '1.6rem' }}>
                Every Teddy Pup comes
              </h2>
              <ul className={styles.checkList}>
                <li>
                  <PawIcon className={styles.checkPaw} />
                  <span>Vaccinated</span>
                </li>
                <li>
                  <PawIcon className={styles.checkPaw} />
                  <span>Dewormed</span>
                </li>
                <li>
                  <PawIcon className={styles.checkPaw} />
                  <span>Verified health certificate from licensed vets</span>
                </li>
                <li>
                  <PawIcon className={styles.checkPaw} />
                  <span>Thoroughly checked before joining your family</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Chapter 3: The way home */}
        <section className={styles.trailSection} aria-labelledby="way-home-title">
          <p className={styles.chapter}>
            <span aria-hidden="true" className={`font-plush ${styles.chapterNum}`}>
              3
            </span>
            <span className="font-scrawl">the way home</span>
          </p>
          <h2 id="way-home-title" className="font-plush text-big" style={{ marginTop: '0.5rem' }}>
            Coming home from abroad
          </h2>

          <ol className={styles.trail}>
            <li>
              <span aria-hidden="true" className={`font-plush ${styles.trailNum}`}>1</span>
              <h3 className={styles.trailTitle}>Reserve your puppy</h3>
              <p className={styles.trailText}>
                Tell us which puppy has captured your heart.
              </p>
            </li>
            <li>
              <span aria-hidden="true" className={`font-plush ${styles.trailNum}`}>2</span>
              <h3 className={styles.trailTitle}>Personalized consultation</h3>
              <p className={styles.trailText}>
                We finalize details with you and share updates on your puppy’s journey.
              </p>
            </li>
            <li>
              <span aria-hidden="true" className={`font-plush ${styles.trailNum}`}>3</span>
              <h3 className={styles.trailTitle}>Import and arrival</h3>
              <p className={styles.trailText}>
                We manage health checks, travel arrangements, and documentation.
              </p>
            </li>
            <li>
              <span aria-hidden="true" className={`font-plush ${styles.trailNum}`}>4</span>
              <h3 className={styles.trailTitle}>Welcome home</h3>
              <p className={styles.trailText}>
                We help your new puppy settle in and ensure a smooth transition into your home.
              </p>
            </li>
          </ol>
        </section>

        {/* Chapter 4: Enquiry letter */}
        <section
          id={`enquire-${puppy.slug}`}
          aria-labelledby="enquire-title"
          className={styles.letterSection}
        >
          <span className={styles.letterStamp} aria-hidden="true">
            <PawIcon style={{ width: '2.2rem', height: '2.2rem' }} />
          </span>

          <div className={styles.letterIntro}>
            <p className={styles.chapter}>
              <span aria-hidden="true" className={`font-plush ${styles.chapterNum}`}>
                4
              </span>
              <span className="font-scrawl">dear TeddyPups…</span>
            </p>
            <h2 id="enquire-title" className="font-plush text-big" style={{ marginTop: '0.4rem' }}>
              Ask about {puppy.name}
            </h2>
            <p className={styles.letterCopy}>
              Leave your details and our team will get back to you promptly — or
              message us on WhatsApp for the quickest reply.
            </p>
          </div>

          <div className={styles.letterFormWrap}>
            {submitted ? (
              <div className={styles.sentCard} role="status" aria-live="polite">
                <p className="font-plush" style={{ fontSize: '1.35rem' }}>
                  Letter received!
                </p>
                <p>
                  Thank you for asking about {puppy.name}. Our Dubai team will reach
                  out shortly — or tap below to chat immediately on WhatsApp.
                </p>
                <div className={styles.sentActions}>
                  <WhatsAppButton label={`Message about ${puppy.name}`} href={waPuppyUrl} />
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGrid}>
                  <div className={styles.field}>
                    <label htmlFor="pup-name">
                      Your name <span className={styles.req}>*</span>
                    </label>
                    <input
                      id="pup-name"
                      name="name"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="pup-phone">
                      Phone or WhatsApp <span className={styles.req}>*</span>
                    </label>
                    <span id="pup-phone-hint" className={styles.hint}>
                      With country code, e.g. +971 50 000 0000
                    </span>
                    <input
                      id="pup-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      aria-describedby="pup-phone-hint"
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="pup-email">Email (optional)</label>
                    <input
                      id="pup-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="pup-area">Your area (optional)</label>
                    <span id="pup-area-hint" className={styles.hint}>
                      e.g. Downtown Dubai or Dubai Marina
                    </span>
                    <input
                      id="pup-area"
                      name="area"
                      autoComplete="address-level2"
                      maxLength={80}
                      aria-describedby="pup-area-hint"
                      className={styles.input}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="pup-message">Message (optional)</label>
                  <textarea
                    id="pup-message"
                    name="message"
                    rows={4}
                    maxLength={2000}
                    defaultValue={`Hi! I'd love to know more about ${puppy.name} (${puppy.breed}).`}
                    className={styles.textarea}
                  />
                </div>

                {formError && (
                  <p className={styles.error} role="alert">
                    {formError}
                  </p>
                )}

                <button type="submit" className="btn btn-primary">
                  Send enquiry
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Previous / Next puppy navigation */}
        <nav aria-label="More puppies" className={styles.moreNav}>
          <Link href={`/puppies/${prevPuppy.slug}`} className={styles.moreCard}>
            <span className={styles.moreThumb}>
              <Image
                src={prevPuppy.image}
                alt={`${prevPuppy.name}, ${prevPuppy.breed}`}
                fill
                loading="lazy"
                sizes="80px"
                style={{
                  objectFit: 'cover',
                  objectPosition: `${prevPuppy.imgPosition.x} ${prevPuppy.imgPosition.y}`,
                }}
              />
            </span>
            <span>
              <span className={`font-scrawl ${styles.moreLabel}`}>Previous pup</span>
              <span className={`font-plush ${styles.moreName}`}>{prevPuppy.name}</span>
            </span>
          </Link>

          <Link href={`/puppies/${nextPuppy.slug}`} className={`${styles.moreCard} ${styles.moreCardNext}`}>
            <span className={styles.moreThumb}>
              <Image
                src={nextPuppy.image}
                alt={`${nextPuppy.name}, ${nextPuppy.breed}`}
                fill
                loading="lazy"
                sizes="80px"
                style={{
                  objectFit: 'cover',
                  objectPosition: `${nextPuppy.imgPosition.x} ${nextPuppy.imgPosition.y}`,
                }}
              />
            </span>
            <span>
              <span className={`font-scrawl ${styles.moreLabel}`}>Next pup</span>
              <span className={`font-plush ${styles.moreName}`}>{nextPuppy.name}</span>
            </span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
