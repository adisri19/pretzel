import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { goneHomePuppies } from '@/data/puppies';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import styles from './GoneHome.module.css';

export const metadata: Metadata = {
  title: 'Gone home',
  description:
    'See the puppies from TeddyPups U.A.E. who have already found their loving families in Dubai and worldwide.',
};

const TICKET_TILTS = ['-1.4deg', '1.1deg', '-0.8deg', '1.5deg', '-1.2deg', '0.7deg'];

export default function GoneHomePage() {
  return (
    <div data-page="gone" className={`tp-page ${styles.page}`}>
      <section aria-labelledby="gone-home-title" className={styles.section}>
        <div className={`gutter ${styles.inner}`}>
          <div className={`tp-boothhead ${styles.boothHead}`}>
            <div>
              <h1 id="gone-home-title" className={`font-plush text-giant ${styles.title}`}>
                Gone home
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 22"
                  preserveAspectRatio="none"
                  className={styles.underline}
                >
                  <path
                    d="M4 14c38-8 68 6 108-1s66-8 108 0 70 7 136-1"
                    pathLength={1}
                  />
                </svg>
              </h1>
              <p className={`text-lede ${styles.lede}`}>
                Every puppy here has already joined a loving family. Looking for
                one just like them? Tell us — we&apos;ll help you find your match.
              </p>
              <Link href="/puppies" className={`btn btn-primary ${styles.cta}`}>
                See available puppies
              </Link>
            </div>

            <div className={`tp-booth ${styles.booth}`}>
              <div className={`tp-booth__teddy ${styles.boothTeddy}`}>
                <TeddyMascot
                  pose="sit"
                  facing="left"
                  blinkDelay="0.9s"
                  label="Teddy at the tickets booth"
                />
              </div>
              <div className={`tp-booth__counter ${styles.counter}`}>
                <span className="font-scrawl">tickets home</span>
              </div>
            </div>
          </div>

          <ul className={`tp-tickets ${styles.tickets}`} aria-label="Puppies who found their families">
            {goneHomePuppies.map((pup, idx) => {
              const tilt = TICKET_TILTS[idx % TICKET_TILTS.length];
              const meta = [pup.breed !== pup.displayName ? pup.breed : '', pup.genderLabel]
                .filter(Boolean)
                .join(', ');

              return (
                <li
                  key={pup.slug}
                  className={`tp-ticket ${styles.ticket}`}
                  data-reveal="true"
                  style={
                    {
                      '--tilt': tilt,
                      '--i': idx % 6,
                    } as React.CSSProperties
                  }
                >
                  <Link href={`/puppies/${pup.slug}`} className={`tp-ticket__link ${styles.ticketLink}`}>
                    <div className={`tp-ticket__main ${styles.ticketMain}`}>
                      <span className={`tp-ticket__photo ${styles.ticketPhoto}`}>
                        <Image
                          src={pup.image}
                          alt={pup.alt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 639px) 22vw, 6.6rem"
                          style={{
                            objectFit: 'cover',
                            objectPosition: `${pup.imgPosition.x} ${pup.imgPosition.y}`,
                            backgroundColor: pup.imgBgColor,
                          }}
                        />
                      </span>

                      <span className={`tp-ticket__body ${styles.ticketBody}`}>
                        <span className={`font-scrawl tp-ticket__kicker ${styles.ticketKicker}`}>
                          one ticket home
                        </span>
                        <span className={`font-plush tp-ticket__name ${styles.ticketName}`}>
                          {pup.displayName}
                        </span>
                        <span className={`tp-ticket__meta ${styles.ticketMeta}`}>{meta}</span>
                        <span className={`tp-ticket__route ${styles.ticketRoute}`}>
                          <span>{pup.where}</span>
                          <svg viewBox="0 0 46 16" aria-hidden="true">
                            <path d="M2 8h38" />
                            <path d="M35 3l6 5-6 5" />
                          </svg>
                          <span>home ♥</span>
                        </span>
                      </span>
                    </div>

                    <div className={`tp-ticket__stub ${styles.ticketStub}`} aria-hidden="true">
                      <span className="font-scrawl">admit one</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
