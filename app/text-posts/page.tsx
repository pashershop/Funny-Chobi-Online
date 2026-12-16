import type { Metadata } from 'next';
import PageFeedLayout from '@/components/PageFeedLayout';
import { getEnvVar, getSiteUrl } from '@/lib/cloudflare';
import { getPublishedCounts, getPublishedPosts } from '@/lib/db';
import { getSiteConfig } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Text Posts',
  description:
    'Read and copy short humorous observations and dry two-liners from Funny Chobi.',
  alternates: {
    canonical: '/text-posts',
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
      emptyMessage="No text posts have been published yet."
    />
  );
}
