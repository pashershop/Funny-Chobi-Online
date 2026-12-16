import type { Metadata } from 'next';
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  Noto_Sans_Bengali,
  Plus_Jakarta_Sans,
} from 'next/font/google';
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

const notoBengali = Noto_Sans_Bengali({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bengali',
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
      default: 'Funny Chobi — হাসুন, শেয়ার করুন! | বাংলা মজার ছবি ও হাসির পোস্ট',
      template: '%s — Funny Chobi',
    },
    description:
      'বাংলাদেশের দৈনন্দিন জীবনের মজার ঘটনা, বাংলা মিম, মজার ছবি এবং ছোট হাসির পোস্টের পরিচ্ছন্ন ঠিকানা — Funny Chobi। হাসুন, শেয়ার করুন!',
    keywords: [
      'Funny Chobi',
      'বাংলা মজার ছবি',
      'বাংলা মিম',
      'হাসির পোস্ট',
      'বাংলা জোকস',
      'মজার পোস্ট',
      'বাংলাদেশ হিউমার',
      'Bangla funny pictures',
      'Bangla memes',
    ],
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      locale: 'bn_BD',
      siteName: 'Funny Chobi',
      title: 'Funny Chobi — হাসুন, শেয়ার করুন! | বাংলা মজার ছবি ও হাসির পোস্ট',
      description:
        'বাংলাদেশের দৈনন্দিন জীবনের মজার ঘটনা, বাংলা মিম, মজার ছবি এবং ছোট হাসির পোস্টের পরিচ্ছন্ন ঠিকানা — Funny Chobi।',
      url: siteUrl,
      images: [
        {
          url: '/images/cover-funny-chobi.jpg',
          width: 1200,
          height: 675,
          alt: 'Funny Chobi কভার ব্যানার',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Funny Chobi — হাসুন, শেয়ার করুন!',
      description:
        'বাংলাদেশের দৈনন্দিন জীবনের মজার ছবি, বাংলা মিম এবং হাসির পোস্টের আধুনিক সংগ্রহশালা।',
      images: ['/images/cover-funny-chobi.jpg'],
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="bn-BD"
      className={`${bricolage.variable} ${jakarta.variable} ${notoBengali.variable} ${ibmMono.variable}`}
    >
      <body className="min-h-screen bg-white text-neutral-950 antialiased" suppressHydrationWarning>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
