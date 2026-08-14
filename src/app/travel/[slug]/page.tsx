import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import PageShell from '@/components/layout/PageShell';
import TripSpread from '@/components/travel/TripSpread';
import { galleryFor, tripGalleries } from '@/data/trip-galleries';
import { trips } from '@/data/trips';

interface Props {
  params: Promise<{ slug: string }>;
}

/** Only slugs that have both a gallery and a matching trip get built. */
export function generateStaticParams() {
  return tripGalleries
    .filter((gallery) => trips.some((trip) => trip.postSlug === gallery.slug))
    .map((gallery) => ({ slug: gallery.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const trip = trips.find((candidate) => candidate.postSlug === slug);
  if (!trip) return { title: 'travel — samantha tan' };
  return {
    title: `${trip.destination.toLowerCase()} — samantha tan`,
    description: `${trip.from.city} to ${trip.to.city}, ${trip.date}.`,
  };
}

/**
 * A single trip: its route as one mono line, then the photos as taped prints.
 *
 * The boarding pass used to sit in a sticky column here. It's gone: the pass is
 * the thing you clicked to arrive, so repeating it whole stole a third of the
 * width from the photos and said nothing new. The route line carries the same
 * information in one line.
 */
export default async function TripPage({ params }: Props) {
  const { slug } = await params;

  const trip = trips.find((candidate) => candidate.postSlug === slug);
  const gallery = galleryFor(slug);

  if (!trip || !gallery) notFound();

  const route = `${trip.from.code} → ${trip.to.code} · ${trip.flightNo} · ${trip.date}`;

  return (
    <PageShell
      theme="light"
      surface="bg-card"
      backHref="/travel"
      backLabel="travel"
      eyebrow={route}
    >
      {gallery.intro && (
        <p className="mb-12 max-w-3xl font-hand text-[clamp(1.5rem,3vw,2.15rem)] leading-tight text-ink-800">
          {gallery.intro}
        </p>
      )}

      <TripSpread photos={gallery.photos} />

      <p className="mt-20 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-600">
        {gallery.photos.length} photo{gallery.photos.length === 1 ? '' : 's'} · {trip.destination}
      </p>
    </PageShell>
  );
}
