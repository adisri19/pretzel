import type { Metadata } from 'next';
import { HowItWorksClient } from './HowItWorksClient';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'Whether you choose to visit us locally in Downtown Dubai or order a rare teacup breed from overseas, TeddyPups makes the experience unforgettable.',
};

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
