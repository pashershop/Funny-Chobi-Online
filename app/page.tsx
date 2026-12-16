import type { Metadata } from 'next';
import PageFeedLayout from '@/components/PageFeedLayout';
import { getEnvVar, getSiteUrl } from '@/lib/cloudflare';
import { getPublishedCounts, getPublishedPosts } from '@/lib/db';
import { getSiteConfig } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Funny Chobi — Minimalist Humor & Photo Publishing',
  description:
    'Browse the latest funny monochrome image posts and dry two-liners on Funny Chobi. Download images, copy text, and share directly.',
  alternates: {
    canonical: '/',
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
    description:
      'Independent black-and-white humor publishing platform for curated funny image and text posts.',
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
        emptyMessage="No published posts are live right now. Check back soon."
      />
    </>
  );
}
