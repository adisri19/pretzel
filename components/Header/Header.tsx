'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import { PawIcon } from '@/components/PawIcon/PawIcon';
import { ScallopEdge } from '@/components/ScallopEdge/ScallopEdge';
import { WHATSAPP_URL } from '@/components/WhatsAppButton/WhatsAppButton';
import styles from './Header.module.css';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/puppies', label: 'Puppies' },
  { href: '/happy-families', label: 'Happy families' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Visit & contact' },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { scrolled, hidden } = useScrollDirection();
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/puppies') {
      return pathname === '/puppies' || pathname.startsWith('/puppies/') || pathname === '/gone-home';
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setMenuOpen(true);
  };

  const closeMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    dialog.close();
    setMenuOpen(false);
  };

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setMenuOpen(false);
    };

    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without <dialog closedby="any">
    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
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
  }, []);

  return (
    <header
      id="site-header"
      data-scrolled={scrolled ? 'true' : 'false'}
      data-hidden={hidden ? 'true' : 'false'}
      data-home={isHome ? 'true' : 'false'}
      className={`tp-header ${styles.header}`}
    >
      <div className={`tp-header__bar gutter ${styles.bar}`}>
        <Link
          href="/"
          className={`tp-header__brand ${styles.brand}`}
          aria-label="TeddyPups U.A.E. — home"
        >
          <Image
            src="/brand/logo.png"
            alt="TeddyPups U.A.E. logo"
            width={56}
            height={56}
            priority
            className={`tp-header__logo ${styles.logo}`}
          />
          <span className={`font-plush tp-header__name ${styles.brandName}`}>
            TeddyPups
          </span>
        </Link>

        <nav aria-label="Main" className={`tp-header__nav ${styles.nav}`}>
          <ul className={styles.navList}>
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    data-active={active ? 'true' : 'false'}
                    className={`tp-nav-link ${styles.navLink}`}
                  >
                    <span>{item.label}</span>
                    <PawIcon className={`tp-nav-link__paw ${styles.navPaw}`} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={`tp-header__end ${styles.end}`}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-whatsapp tp-header__wa ${styles.headerWa}`}
          >
            WhatsApp us
          </a>

          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-dialog"
            aria-label="Open navigation menu"
            onClick={openMenu}
            className={styles.menuBtn}
          >
            <PawIcon className={styles.menuBtnPaw} />
            <span>Menu</span>
          </button>
        </div>
      </div>

      <ScallopEdge variant="hem" fill="#fffdf8" className={`tp-header__hem ${styles.hem}`} />

      <dialog
        id="mobile-nav-dialog"
        ref={dialogRef}
        aria-label="Site menu"
        className={`tp-menu ${styles.menu}`}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className={`gutter ${styles.menuInner}`}>
          <div className={styles.menuTop}>
            <span className={`font-scrawl ${styles.menuPrompt}`}>where to, friend?</span>
            <button
              type="button"
              onClick={closeMenu}
              className={styles.closeBtn}
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile" className={styles.menuNav}>
            <ul className={styles.menuList}>
              {NAV_LINKS.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} style={{ '--i': idx } as React.CSSProperties}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? 'page' : undefined}
                      data-active={active ? 'true' : 'false'}
                      className={`font-plush ${styles.menuLink}`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.menuBottom}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-whatsapp ${styles.menuWa}`}
            >
              WhatsApp us
            </a>
            <p className={styles.menuPhone}>
              <a href="tel:+971500000000">+971 50 000 0000</a>
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
