import type { Metadata, Viewport } from 'next';
import { Fraunces, Figtree, Shantell_Sans } from 'next/font/google';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import { IntroCurtain } from '@/components/IntroCurtain/IntroCurtain';
import { TeddyInteractions } from '@/components/TeddyInteractions/TeddyInteractions';
import { WHATSAPP_URL } from '@/components/WhatsAppButton/WhatsAppButton';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['SOFT', 'WONK', 'opsz'],
  variable: '--font-fraunces',
  display: 'swap',
});

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
});

const shantell = Shantell_Sans({
  subsets: ['latin'],
  axes: ['BNCE', 'INFM', 'SPAC'],
  variable: '--font-shantell',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#fffdf8',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://puppy.instabizweb.com'),
  title: {
    default: 'TeddyPups U.A.E. — Premium teacup puppies in Dubai',
    template: '%s | TeddyPups U.A.E.',
  },
  description:
    'Meet your new best friend in our Dubai showroom, or order a rare miniature breed from trusted breeders worldwide.',
  openGraph: {
    title: 'TeddyPups U.A.E. — Premium teacup puppies in Dubai',
    description:
      'Meet your new best friend in our Dubai showroom, or order a rare miniature breed from trusted breeders worldwide.',
    images: [{ url: '/brand/logo.png' }],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${figtree.variable} ${shantell.variable}`}
    >
      <body>
        <IntroCurtain />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="site-main">
          {children}
        </main>
        <Footer />

        {/* Mobile sticky quick-contact bar */}
        <div data-whatsapp-bar="true" className="mobile-wa-bar">
          <div className="mobile-wa-bar__inner">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mobile-wa-bar__wa"
            >
              WhatsApp us
            </a>
            <a href="tel:+971500000000" className="btn btn-ghost mobile-wa-bar__call">
              Call
            </a>
          </div>
        </div>

        <TeddyInteractions />
      </body>
    </html>
  );
}
