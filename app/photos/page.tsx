import type { Metadata } from 'next';
import PageFeedLayout from '@/components/PageFeedLayout';
import { getEnvVar, getSiteUrl } from '@/lib/cloudflare';
import { getPublishedCounts, getPublishedPosts } from '@/lib/db';
import { getSiteConfig } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'মজার ছবি',
  description:
    'Funny Chobi-তে প্রকাশিত বাছাইকৃত বাংলা মজার ছবি ও মিম দেখুন, ডাউনলোড করুন এবং বন্ধুদের সাথে শেয়ার করুন।',
  keywords: ['Funny Chobi ছবি', 'বাংলা মজার ছবি', 'বাংলা মিম', 'ফানি ছবি'],
  alternates: {
    canonical: '/photos',
  },
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    siteName: 'Funny Chobi',
    title: 'মজার ছবি — Funny Chobi',
    description:
      'বাছাইকৃত বাংলা মজার ছবি ও মিম একসাথে দেখুন এবং সহজেই সেভ ও শেয়ার করুন।',
    url: '/photos',
  },
};

export default async function PhotosPage() {
  const [photoPosts, counts] = await Promise.all([
    getPublishedPosts('image'),
    getPublishedCounts(),
  ]);

  const siteUrl = getSiteUrl();
  const siteConfig = getSiteConfig();
  const logoUrl =
    getEnvVar('NEXT_PUBLIC_LOGO_URL') || '/assets/aistudio/profile_transparent_2048_56f4505c.png';
  const coverUrl = getEnvVar('NEXT_PUBLIC_COVER_URL') || '/images/cover-funny-chobi.jpg';

  return (
    <PageFeedLayout
      activeTab="photos"
      posts={photoPosts}
      recentPhotoPosts={photoPosts}
      counts={counts}
      siteUrl={siteUrl}
      logoUrl={logoUrl}
      coverUrl={coverUrl}
      instagramUrl={siteConfig.instagramUrl}
      emptyMessage="এখনো কোনো ছবির পোস্ট প্রকাশিত হয়নি।"
    />
  );
}
