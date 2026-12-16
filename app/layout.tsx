import type { Metadata } from 'next';
import { Bricolage_Grotesque, IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import { getSiteUrl } from '@/lib/cloudflare';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-bricolage',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

export function generateMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: 'Funny Chobi — Minimalist Humor & Photo Publishing',
      template: '%s — Funny Chobi',
    },
    description:
      'Funny Chobi is an independent black-and-white humor publishing platform featuring curated funny image posts and dry two-liners.',
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      siteName: 'Funny Chobi',
      title: 'Funny Chobi — Minimalist Humor & Photo Publishing',
      description:
        'Independent black-and-white humor publishing platform featuring curated funny image posts and dry two-liners.',
      url: siteUrl,
      images: [
        {
          url: '/images/cover-funny-chobi.jpg',
          width: 1200,
          height: 675,
          alt: 'Funny Chobi Cover Banner',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Funny Chobi — Minimalist Humor & Photo Publishing',
      description:
        'Independent black-and-white humor publishing platform featuring curated funny image posts and dry two-liners.',
      images: ['/images/cover-funny-chobi.jpg'],
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable} ${ibmMono.variable}`}
    >
      <body className="min-h-screen bg-white text-neutral-950 antialiased" suppressHydrationWarning>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
