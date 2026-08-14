import type { Metadata } from 'next';
import { Caveat, IBM_Plex_Mono, Inter, Playfair_Display } from 'next/font/google';

import { ChromeTransitionProvider } from '@/components/ui/ChromeTransition';

import './globals.css';

// Caveat and Inter are variable fonts — no `weight` so the whole axis is available.
const hand = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

// Editorial display face for the trip-card titles. Variable, with a real italic.
const serif = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "samantha tan",
  description:
    'Film photography, travel, food rankings, moving around, and a lot of data work. Click around.',
  openGraph: {
    title: 'samantha tan',
    description: 'Click around to learn about me.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hand.variable} ${mono.variable} ${sans.variable} ${serif.variable}`}>
      <body className="font-sans">
        <ChromeTransitionProvider>{children}</ChromeTransitionProvider>
      </body>
    </html>
  );
}
