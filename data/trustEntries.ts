export type StampShape = 'round' | 'ticket' | 'oval' | 'scallop';

export interface TrustEntry {
  id: string;
  stampShape: StampShape;
  inkColor: string;
  tilt: string;
  index: number;
  title: string;
  text: string;
}

export const trustEntries: TrustEntry[] = [
  {
    id: 'health',
    stampShape: 'round',
    inkColor: '#a24a1a',
    tilt: '-8deg',
    index: 0,
    title: 'Vet-checked & healthy',
    text: 'Every puppy comes vaccinated, dewormed, and with a verified health certificate.',
  },
  {
    id: 'travel',
    stampShape: 'ticket',
    inkColor: '#1f6b45',
    tilt: '5deg',
    index: 1,
    title: 'Korea to Dubai, safely',
    text: 'Trusted breeders, safe travel, and premium care from start to finish.',
  },
  {
    id: 'support',
    stampShape: 'oval',
    inkColor: '#5a3a28',
    tilt: '-4deg',
    index: 2,
    title: 'Support 24/7',
    text: 'Always here to help, from choosing your puppy to post-delivery support.',
  },
  {
    id: 'worldwide',
    stampShape: 'scallop',
    inkColor: '#c2622b',
    tilt: '7deg',
    index: 3,
    title: 'Trusted by families worldwide',
    text: 'Puppies delivered to loving homes all around the world.',
  },
];
