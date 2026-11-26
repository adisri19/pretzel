import type { Metadata } from 'next';
import { HappyFamiliesClient } from './HappyFamiliesClient';

export const metadata: Metadata = {
  title: 'Happy families',
  description:
    'Wall of happy endings — 64 real moments from loving TeddyPups U.A.E. puppy families across Dubai and around the world.',
};

export default function HappyFamiliesPage() {
  return <HappyFamiliesClient />;
}
