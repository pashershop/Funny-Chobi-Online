import type { Metadata } from 'next';
import PageFeedLayout from '@/components/PageFeedLayout';
import { getEnvVar, getSiteUrl } from '@/lib/cloudflare';
import { getPublishedCounts, getPublishedPosts } from '@/lib/db';
import { getSiteConfig } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'হাসির পোস্ট',
  description:
    'দৈনন্দিন জীবনের মজার পর্যবেক্ষণ, বাংলা জোকস এবং ছোট হাসির পোস্ট পড়ুন ও কপি করুন Funny Chobi-তে।',
  keywords: ['বাংলা জোকস', 'হাসির পোস্ট', 'ছোট জোকস', 'Funny Chobi টেক্সট পোস্ট'],
  alternates: {
    canonical: '/text-posts',
  },
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    siteName: 'Funny Chobi',
    title: 'হাসির পোস্ট — Funny Chobi',
    description:
      'বাংলা জোকস, মজার ক্যাপশন এবং ছোট ওয়ান-লাইনারের পরিচ্ছন্ন সংগ্রহ।',
    url: '/text-posts',
  },
};

export default async function TextPostsPage() {
  const [textPosts, photoPosts, counts] = await Promise.all([
    getPublishedPosts('text'),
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
      activeTab="text"
      posts={textPosts}
      recentPhotoPosts={photoPosts}
      counts={counts}
      siteUrl={siteUrl}
      logoUrl={logoUrl}
      coverUrl={coverUrl}
      instagramUrl={siteConfig.instagramUrl}
      emptyMessage="এখনো কোনো টেক্সট পোস্ট প্রকাশিত হয়নি।"
    />
  );
}
