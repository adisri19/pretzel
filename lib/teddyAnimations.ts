/**
 * Vanilla JS behaviors for scroll reveals, home house doorway trigger,
 * and subtle ambient interactions. Re-binds safely across route transitions.
 */

export function initTeddyInteractions(): () => void {
  if (typeof window === 'undefined') return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups: Array<() => void> = [];

  // 1. Scroll reveals supporting both [data-reveal] (live [data-armed]/[data-revealed]) and .is-visible
  const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (revealEls.length > 0) {
    if (reduced || typeof IntersectionObserver === 'undefined') {
      revealEls.forEach((el) => {
        el.setAttribute('data-revealed', 'true');
        el.classList.add('is-visible');
      });
    } else {
      const vh = window.innerHeight || 800;
      const toObserve: HTMLElement[] = [];

      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.setAttribute('data-revealed', 'true');
          el.classList.add('is-visible');
        } else {
          el.setAttribute('data-armed', 'true');
          toObserve.push(el);
        }
      });

      if (toObserve.length > 0) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.setAttribute('data-revealed', 'true');
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
        );
        toObserve.forEach((el) => io.observe(el));
        cleanups.push(() => io.disconnect());
      }
    }
  }

  // 2. Home section (.tp-home) doorway swing open on scroll into view
  const homeSec = document.querySelector<HTMLElement>('.tp-home');
  if (homeSec) {
    if (reduced || typeof IntersectionObserver === 'undefined') {
      homeSec.setAttribute('data-visited', 'true');
    } else {
      const homeIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              homeSec.setAttribute('data-visited', 'true');
              homeIo.disconnect();
            }
          });
        },
        { threshold: 0.35 }
      );
      homeIo.observe(homeSec);
      cleanups.push(() => homeIo.disconnect());
    }
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
