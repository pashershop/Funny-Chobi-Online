import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@/types/post';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PageProfileHeader, { type PageTab } from '@/components/PageProfileHeader';
import PostCard from '@/components/PostCard';
import { getOptimizedImageUrl } from '@/lib/slug';

interface PageFeedLayoutProps {
  activeTab: PageTab;
  posts: Post[];
  recentPhotoPosts: Post[];
  counts: { total: number; image: number; text: number };
  siteUrl: string;
  logoUrl?: string;
  coverUrl?: string;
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
  emptyMessage,
}: PageFeedLayoutProps) {
  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SiteHeader logoUrl={logoUrl} hideWhenProfileVisible />
      <PageProfileHeader
        activeTab={activeTab}
        totalPosts={counts.total}
        logoUrl={logoUrl}
        coverUrl={coverUrl}
        siteUrl={siteUrl}
      />

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          {/* Left Column: Facebook Page Intro & Recent Photos */}
          <aside className="w-full shrink-0 space-y-6 lg:sticky lg:top-20 lg:w-[320px]">
            <section className="rounded-xl border border-neutral-200 bg-white p-5">
              <h2 className="font-display text-base font-bold text-neutral-950">
                Intro
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                An independent monochrome humor page. Every frame and one-liner is curated by hand — built to browse cleanly, save in full resolution, and send to friends.
              </p>

              <dl className="mt-4 space-y-2 border-t border-neutral-200 pt-4 text-xs text-neutral-600">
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

            {recentPhotoPosts.length > 0 && (
              <section className="rounded-xl border border-neutral-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-neutral-950">
                    Photos
                  </h2>
                  <Link
                    href="/photos"
                    className="text-xs font-semibold text-neutral-600 hover:text-neutral-950 hover:underline"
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
                          sizes="150px"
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

          {/* Right Column: Main Chronological Feed */}
          <section aria-label="Published Posts" className="min-w-0 flex-1 max-w-[680px]">
            {posts.length === 0 ? (
              <div className="rounded-xl border border-neutral-200 bg-white px-6 py-12 text-center">
                <p className="font-display text-lg font-bold text-neutral-950">
                  Nothing here yet
                </p>
                <p className="mt-1.5 text-sm text-neutral-600">{emptyMessage}</p>
              </div>
            ) : (
              <div className="space-y-6">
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
