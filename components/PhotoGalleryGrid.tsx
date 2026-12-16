'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ImageOff, X } from 'lucide-react';
import type { Post } from '@/types/post';
import { formatPostDate, getOptimizedImageUrl } from '@/lib/slug';
import PostShareControls from '@/components/PostShareControls';
import { actionButtonClasses } from '@/components/ui/ActionButton';

interface PhotoGalleryGridProps {
  posts: Post[];
  siteUrl: string;
  emptyMessage: string;
}

export default function PhotoGalleryGrid({
  posts,
  siteUrl,
  emptyMessage,
}: PhotoGalleryGridProps) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedPost) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPost(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPost]);

  if (posts.length === 0) {
    return (
      <div className="rounded-xl border border-neutral-200 bg-white px-6 py-12 text-center shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <p className="font-display text-lg font-bold text-neutral-950">এখনো কোনো ছবি নেই</p>
        <p className="mt-1.5 text-sm text-neutral-600">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {posts.map((post, index) => {
          const thumbSrc = post.image_url ? getOptimizedImageUrl(post.image_url, 600) : null;
          const isFailed = Boolean(failedIds[post.id]);
          const dateLabel = formatPostDate(post.published_at || post.created_at);

          return (
            <article
              key={post.id}
              className="group min-w-0 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-neutral-300"
            >
              <button
                type="button"
                onClick={() => setSelectedPost(post)}
                aria-label={`ছবির প্রিভিউ: ${post.content.slice(0, 60) || post.slug}`}
                className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-neutral-950"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
                  {thumbSrc && !isFailed ? (
                    <Image
                      src={thumbSrc}
                      alt={post.content.slice(0, 100) || 'Funny Chobi মজার ছবি'}
                      fill
                      priority={index < 3}
                      sizes="(max-width: 640px) 50vw, 240px"
                      className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [post.id]: true }))
                      }
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-neutral-400">
                      <ImageOff className="h-5 w-5" aria-hidden="true" />
                      <span className="text-[11px]">পাওয়া যায়নি</span>
                    </div>
                  )}
                </div>
              </button>

              <div className="flex min-w-0 items-center justify-between gap-2 border-t border-neutral-100 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-neutral-900">
                    {post.content.trim() || 'ছবির পোস্ট'}
                  </p>
                  <time
                    dateTime={post.published_at || post.created_at}
                    className="block text-[11px] text-neutral-500 tabular-nums"
                  >
                    {dateLabel}
                  </time>
                </div>

                <Link
                  href={`/post/${post.slug}`}
                  aria-label={`পোস্ট খুলুন: ${post.slug}`}
                  className={actionButtonClasses({ variant: 'ghost', size: 'xs', className: 'px-2' })}
                >
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Photo Preview Lightbox */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ছবির প্রিভিউ"
          onClick={() => setSelectedPost(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-neutral-200 bg-white shadow-lg"
          >
            <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-neutral-950">Funny Chobi</p>
                <time
                  dateTime={selectedPost.published_at || selectedPost.created_at}
                  className="block text-[11px] text-neutral-500 tabular-nums"
                >
                  {formatPostDate(selectedPost.published_at || selectedPost.created_at)}
                </time>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <Link
                  href={`/post/${selectedPost.slug}`}
                  className={actionButtonClasses({ variant: 'secondary', size: 'xs' })}
                >
                  <span>পোস্ট খুলুন</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  aria-label="প্রিভিউ বন্ধ করুন"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {selectedPost.image_url && (
              <div className="bg-neutral-50">
                <Image
                  src={getOptimizedImageUrl(selectedPost.image_url, 1400)}
                  alt={selectedPost.content.slice(0, 120) || 'Funny Chobi মজার ছবি'}
                  width={1400}
                  height={1050}
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="mx-auto h-auto max-h-[60vh] w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            {selectedPost.content.trim() && (
              <p className="border-t border-neutral-100 px-4 py-3.5 text-sm leading-relaxed text-neutral-900 whitespace-pre-line sm:px-5">
                {selectedPost.content}
              </p>
            )}

            <PostShareControls post={selectedPost} siteUrl={siteUrl} variant="card" />
          </div>
        </div>
      )}
    </>
  );
}
