import React from 'react';
import { PuppyLineup } from '@/components/PuppyLineup/PuppyLineup';
import { MeetSection } from '@/components/MeetSection/MeetSection';
import { PathsSection } from '@/components/PathsSection/PathsSection';
import { ChatJourney } from '@/components/ChatJourney/ChatJourney';
import { TrustBook } from '@/components/TrustBook/TrustBook';
import { PhotoWall } from '@/components/PhotoWall/PhotoWall';
import { NightFAQ } from '@/components/NightFAQ/NightFAQ';
import { HomeHouse } from '@/components/HomeHouse/HomeHouse';

const petStoreJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'PetStore',
  name: 'TeddyPups U.A.E.',
  description:
    'TeddyPups U.A.E. is a Dubai-based brand specializing in miniature puppies, offering premium services and worldwide shipping.',
  url: 'https://puppy.instabizweb.com',
  telephone: '+971 50 000 0000',
  email: 'info@teddypups.ae',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Downtown Dubai',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(petStoreJsonLd) }}
      />
      <PuppyLineup />
      <MeetSection />
      <PathsSection />
      <ChatJourney />
      <TrustBook />
      <PhotoWall />
      <NightFAQ />
      <HomeHouse />
    </>
  );
}
