import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@/types/post';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PageProfileHeader, { type PageTab } from '@/components/PageProfileHeader';
import PostCard from '@/components/PostCard';
import PhotoGalleryGrid from '@/components/PhotoGalleryGrid';
import { getOptimizedImageUrl } from '@/lib/slug';

interface PageFeedLayoutProps {
  activeTab: PageTab;
  posts: Post[];
  recentPhotoPosts: Post[];
  counts: { total: number; image: number; text: number };
  siteUrl: string;
  logoUrl?: string;
  coverUrl?: string;
  instagramUrl?: string;
  emptyMessage: string;
}

export default function PageFeedLayout({
  activeTab,
  posts,
  recentPhotoPosts,
  counts,
  siteUrl,
  logoUrl,
  coverUrl,
  instagramUrl,
  emptyMessage,
}: PageFeedLayoutProps) {
  const isPhotosGallery = activeTab === 'photos';

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SiteHeader logoUrl={logoUrl} hideWhenProfileVisible />
      <PageProfileHeader
        activeTab={activeTab}
        totalPosts={counts.total}
        logoUrl={logoUrl}
        coverUrl={coverUrl}
        instagramUrl={instagramUrl}
        siteUrl={siteUrl}
      />

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[296px_minmax(0,1fr)] lg:items-start lg:gap-8">
          {/* Left Column: Page Intro & Recent Photos */}
          <aside className="min-w-0 space-y-5 lg:sticky lg:top-20">
            <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h2 className="font-display text-base font-bold text-neutral-950">
                Intro
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                An independent monochrome humor page. Every frame and one-liner is curated by hand — built to browse cleanly, save in full resolution, and send to friends.
              </p>

              <dl className="mt-4 space-y-2 border-t border-neutral-100 pt-4 text-xs text-neutral-600">
                <div className="flex items-center justify-between">
                  <dt>Total published</dt>
                  <dd className="font-mono font-medium tabular-nums text-neutral-950">
                    {counts.total}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt>Photo posts</dt>
                  <dd className="font-mono font-medium tabular-nums text-neutral-950">
                    {counts.image}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt>Text posts</dt>
                  <dd className="font-mono font-medium tabular-nums text-neutral-950">
                    {counts.text}
                  </dd>
                </div>
              </dl>
            </section>

            {!isPhotosGallery && recentPhotoPosts.length > 0 && (
              <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-neutral-950">
                    Photos
                  </h2>
                  <Link
                    href="/photos"
                    className="whitespace-nowrap text-xs font-semibold text-neutral-600 hover:text-neutral-950 hover:underline"
                  >
                    See all
                  </Link>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  {recentPhotoPosts.slice(0, 4).map((photo) => (
                    <Link
                      key={photo.id}
                      href={`/post/${photo.slug}`}
                      className="relative aspect-square overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100"
                    >
                      {photo.image_url && (
                        <Image
                          src={getOptimizedImageUrl(photo.image_url, 400)}
                          alt={photo.content.slice(0, 80) || 'Funny Chobi photo'}
                          fill
                          sizes="140px"
                          className="object-cover transition-transform duration-200 hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </aside>

          {/* Right Column: Photo Gallery Grid or Chronological Feed */}
          <section
            aria-label={isPhotosGallery ? 'Photo Gallery' : 'Published Posts'}
            className="min-w-0"
          >
            {isPhotosGallery ? (
              <PhotoGalleryGrid
                posts={posts}
                siteUrl={siteUrl}
                emptyMessage={emptyMessage}
              />
            ) : posts.length === 0 ? (
              <div className="rounded-xl border border-neutral-200 bg-white px-6 py-12 text-center shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <p className="font-display text-lg font-bold text-neutral-950">
                  Nothing here yet
                </p>
                <p className="mt-1.5 text-sm text-neutral-600">{emptyMessage}</p>
              </div>
            ) : (
              <div className="space-y-5">
                {posts.map((post, index) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    siteUrl={siteUrl}
                    logoUrl={logoUrl}
                    priorityImage={index === 0 && post.post_type === 'image'}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
