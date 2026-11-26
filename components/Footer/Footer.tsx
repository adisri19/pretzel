import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { WHATSAPP_URL } from '@/components/WhatsAppButton/WhatsAppButton';
import styles from './Footer.module.css';

const FOOTER_STARS = [
  { left: '6%', top: '18%', width: '12.6px', delay: '0.00s' },
  { left: '14%', top: '42%', width: '8.4px', delay: '0.40s' },
  { left: '23%', top: '12%', width: '9.8px', delay: '0.80s' },
  { left: '31%', top: '30%', width: '7px', delay: '1.20s' },
  { left: '44%', top: '9%', width: '11.2px', delay: '1.60s' },
  { left: '52%', top: '36%', width: '7.7px', delay: '2.00s' },
  { left: '63%', top: '15%', width: '10.5px', delay: '2.40s' },
  { left: '71%', top: '40%', width: '7px', delay: '2.80s' },
  { left: '92%', top: '33%', width: '8.4px', delay: '3.20s' },
];

const FOOTER_LINKS = [
  { href: '/puppies', label: 'Available puppies' },
  { href: '/gone-home', label: 'Gone home' },
  { href: '/happy-families', label: 'Happy families' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/how-it-works#delivery', label: 'Delivery & collection' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Visit & contact' },
];

export function Footer() {
  return (
    <footer className={`tp-footer ${styles.footer}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className={`tp-footer__hill ${styles.hill}`}
      >
        <path d="M0 80V44c120-30 240-44 360-30s240 46 360 34 240-58 360-46 240 40 360 26v52z" />
      </svg>

      <div aria-hidden="true" className={styles.skyDecor}>
        {FOOTER_STARS.map((s, idx) => (
          <svg
            key={idx}
            viewBox="0 0 40 40"
            className="tp-twinkle"
            style={
              {
                left: s.left,
                top: s.top,
                width: s.width,
                '--delay': s.delay,
              } as React.CSSProperties
            }
            aria-hidden="true"
          >
            <path
              d="M20 3c1.6 9.4 7.6 15.4 17 17-9.4 1.6-15.4 7.6-17 17-1.6-9.4-7.6-15.4-17-17 9.4-1.6 15.4-7.6 17-17z"
              fill="currentColor"
            />
          </svg>
        ))}
        <span className={`tp-moon ${styles.moon}`} />
      </div>

      <div className={`gutter ${styles.inner}`}>
        <div className={styles.grid}>
          {/* Brand intro */}
          <div className={styles.brandIntro}>
            <p className={`font-plush text-big ${styles.headline}`}>Home, at last.</p>
            <p className={styles.tagline}>
              TeddyPups U.A.E. is a Dubai-based brand specializing in miniature
              puppies, offering premium services and worldwide shipping.
            </p>
          </div>

          {/* Woven Basket with Teddy */}
          <div className={styles.basketWrap}>
            <div className={`tp-basket ${styles.basket}`}>
              <svg aria-hidden="true" viewBox="0 0 300 240" className={styles.basketBack}>
                <ellipse cx="212" cy="145" rx="96" ry="12" className={styles.basketHollow} />
                <path d="M116 145 A96 12 0 0 1 308 145" className={styles.basketRimLine} />
                <path d="M116 145 A96 12 0 0 1 308 145" className={styles.basketRim} />
              </svg>

              <div className={styles.basketPup}>
                <TeddyMascot
                  pose="snug"
                  facing="right"
                  blinkDelay="1.3s"
                  label="Teddy, sitting snug in his basket"
                />
              </div>

              <svg aria-hidden="true" viewBox="0 0 300 240" className={styles.basketFront}>
                <path
                  d="M116 145 C118 180 126 214 138 232 L286 232 C298 214 306 180 308 145 A96 12 0 0 1 116 145 Z"
                  className={styles.basketBody}
                />
                <path
                  d="M121 178 Q212 197 303 178 M127 206 Q212 223 297 206"
                  className={styles.basketWeave}
                />
                <path
                  d="M150 164 L158 230 M182 168 L185 232 M212 169 V232 M242 168 L239 232 M274 164 L266 230"
                  className={`${styles.basketWeave} ${styles.basketStakes}`}
                />
                <path d="M116 145 A96 12 0 0 0 308 145" className={styles.basketRimLine} />
                <path d="M116 145 A96 12 0 0 0 308 145" className={styles.basketRim} />
              </svg>
            </div>
          </div>

          {/* Explore links */}
          <nav aria-label="Footer" className={styles.navCol}>
            <h2 className={`font-scrawl ${styles.colLabel}`}>Explore</h2>
            <ul className={styles.linkList}>
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.navLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Say hello */}
          <div className={styles.contactCol}>
            <h2 className={`font-scrawl ${styles.colLabel}`}>Say hello</h2>
            <ul className={styles.contactList}>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  WhatsApp +971 50 000 0000
                </a>
              </li>
              <li>
                <a href="mailto:info@teddypups.ae" className={styles.contactLink}>
                  info@teddypups.ae
                </a>
              </li>
              <li>Downtown Dubai, United Arab Emirates</li>
            </ul>

            <ul className={styles.socialList} aria-label="Social media">
              <li>
                <Link href="/happy-families" className={styles.socialPill}>
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="/puppies" className={styles.socialPill}>
                  TikTok
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.socialPill}>
                  Facebook
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span className={styles.copyBrand}>
            <Image
              src="/brand/logo.png"
              alt=""
              width={36}
              height={36}
              loading="lazy"
              className={styles.bottomLogo}
            />
            © 2026 TeddyPups U.A.E.
          </span>
          <span className={`font-scrawl ${styles.bottomNote}`}>
            every puppy is family
          </span>
        </div>
      </div>
    </footer>
  );
}
