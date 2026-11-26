import type { Metadata } from 'next';
import { PuppiesClient } from './PuppiesClient';

export const metadata: Metadata = {
  title: 'Available puppies',
  description:
    'Browse all available teacup and teddy bear puppies at TeddyPups U.A.E. Maltipoo, Korean Teacup Poodle, Cavapoo, Pomeranian, Shih Tzu, and Toy Poodle.',
};

export default function PuppiesPage() {
  return <PuppiesClient />;
}
