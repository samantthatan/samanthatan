import type { Metadata } from 'next';

import CameraSlideshow from '@/components/film/CameraSlideshow';
import PageShell from '@/components/layout/PageShell';
import { pageHeaders } from '@/data/pages';
import { fujiIntro, fujiPhotos } from '@/data/fuji';

export const metadata: Metadata = {
  title: 'photos — samantha tan',
  description: `${fujiPhotos.length} favourites, shot on a Fujifilm X-T30 III.`,
};

/**
 * Photos, shown in the back of the camera they were taken on.
 *
 * The eyebrow reads "photos" rather than "film" — these are digital, and the
 * old page's 35mm framing didn't match what's actually here.
 */
export default function FilmPage() {
  return (
    <PageShell theme="light" eyebrow={pageHeaders.photos.eyebrow}>
      <p className="font-mono text-[13.5px] leading-[2.1] text-ink-800 sm:text-[14.5px]">
        {fujiIntro.before}
        <span aria-hidden className="mx-1 inline-block bg-ink-900 px-1.5 py-0.5 text-[11px] font-medium text-white">
          ✕
        </span>
        <span className="underline decoration-ink-600/40 underline-offset-4">
          {fujiIntro.camera}
        </span>
      </p>

      <div className="mt-16">
        <CameraSlideshow />
      </div>
    </PageShell>
  );
}
