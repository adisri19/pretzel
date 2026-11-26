import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allPuppies, getPuppyBySlug } from '@/data/puppies';
import { PuppyDetailClient } from './PuppyDetailClient';

export function generateStaticParams() {
  return allPuppies.map((puppy) => ({ slug: puppy.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const puppy = getPuppyBySlug(params.slug);
  if (!puppy) {
    return { title: 'Puppy not found' };
  }
  return {
    title: `${puppy.name} — ${puppy.breed}`,
    description: `${puppy.name} is a ${puppy.age} ${puppy.genderLabel} ${puppy.breed} available through TeddyPups U.A.E. in Dubai.`,
  };
}

export default function PuppyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const idx = allPuppies.findIndex((p) => p.slug === params.slug);
  if (idx === -1) notFound();

  const puppy = allPuppies[idx];
  const prevPuppy = allPuppies[(idx - 1 + allPuppies.length) % allPuppies.length];
  const nextPuppy = allPuppies[(idx + 1) % allPuppies.length];

  return (
    <PuppyDetailClient
      puppy={puppy}
      prevPuppy={prevPuppy}
      nextPuppy={nextPuppy}
    />
  );
}
