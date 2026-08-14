import type { Metadata } from 'next';

import AboutBoard from '@/components/about/AboutBoard';
import PageShell from '@/components/layout/PageShell';
import { pageHeaders } from '@/data/pages';

export const metadata: Metadata = {
  title: 'about — samantha tan',
  description: 'A letter, rather than a bio.',
};

/**
 * A letter with photos lying on top of it.
 *
 * The board handles its own layout because the polaroids are positioned relative
 * to the text, not to the page — see `AboutBoard` for why the drag interaction
 * has a keyboard-safe escape hatch.
 */
export default function AboutPage() {
  return (
    <PageShell theme="light" eyebrow={pageHeaders.about.eyebrow}>
      <div className="mx-auto max-w-[1100px]">
        <AboutBoard />
      </div>
    </PageShell>
  );
}
