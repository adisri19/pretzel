import type { Metadata } from 'next';
import { allFaqs } from '@/data/faqs';
import { FAQClient } from './FaqClient';

export const metadata: Metadata = {
  title: 'Questions & answers',
  description:
    'Frequently asked questions about TeddyPups U.A.E. vaccinations, Korea-to-Dubai puppy imports, showroom visits in Downtown Dubai, delivery, and payment.',
};

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FAQClient />
    </>
  );
}
