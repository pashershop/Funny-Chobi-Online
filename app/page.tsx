import type { Metadata } from 'next';
import PageFeedLayout from '@/components/PageFeedLayout';
import { getEnvVar, getSiteUrl } from '@/lib/cloudflare';
import { getPublishedCounts, getPublishedPosts } from '@/lib/db';
import { getSiteConfig } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Funny Chobi — হাসুন, শেয়ার করুন! | বাংলা মজার ছবি ও হাসির পোস্ট',
  description:
    'বাংলাদেশের দৈনন্দিন জীবনের মজার ছবি, বাংলা মিম এবং ছোট হাসির পোস্ট দেখুন Funny Chobi-তে। ছবি ডাউনলোড করুন, লেখা কপি করুন ও সরাসরি শেয়ার করুন।',
  keywords: [
    'Funny Chobi',
    'বাংলা মজার ছবি',
    'বাংলা মিম',
    'হাসির পোস্ট',
    'বাংলা জোকস',
    'বাংলাদেশ',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    siteName: 'Funny Chobi',
    title: 'Funny Chobi — হাসুন, শেয়ার করুন!',
    description:
      'বাংলাদেশের দৈনন্দিন জীবনের মজার ছবি, বাংলা মিম ও ছোট হাসির পোস্টের আধুনিক সংগ্রহশালা।',
    url: '/',
  },
};

export default async function HomePage() {
  const [posts, photoPosts, counts] = await Promise.all([
    getPublishedPosts(),
    getPublishedPosts('image'),
    getPublishedCounts(),
  ]);

  const siteUrl = getSiteUrl();
  const siteConfig = getSiteConfig();
  const logoUrl =
    getEnvVar('NEXT_PUBLIC_LOGO_URL') || '/assets/aistudio/profile_transparent_2048_56f4505c.png';
  const coverUrl = getEnvVar('NEXT_PUBLIC_COVER_URL') || '/images/cover-funny-chobi.jpg';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Funny Chobi',
    url: siteUrl,
    inLanguage: 'bn-BD',
    description:
      'বাংলাদেশের দৈনন্দিন জীবনের মজার ছবি, বাংলা মিম এবং হাসির পোস্টের পরিচ্ছন্ন প্রকাশনা — হাসুন, শেয়ার করুন!',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageFeedLayout
        activeTab="posts"
        posts={posts}
        recentPhotoPosts={photoPosts}
        counts={counts}
        siteUrl={siteUrl}
        logoUrl={logoUrl}
        coverUrl={coverUrl}
        instagramUrl={siteConfig.instagramUrl}
        emptyMessage="এই মুহূর্তে কোনো প্রকাশিত পোস্ট নেই। খুব শীঘ্রই নতুন মজার পোস্ট আসছে!"
      />
    </>
  );
}
