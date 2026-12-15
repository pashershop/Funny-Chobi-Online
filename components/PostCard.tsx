'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ImageOff } from 'lucide-react';
import type { Post } from '@/types/post';
import { formatPostDate, getOptimizedImageUrl } from '@/lib/slug';
import PostShareControls from '@/components/PostShareControls';
import { getImagePlaceholder, resolveBrandProfileSrc } from '@/lib/brand-assets';

interface PostCardProps {
  post: Post;
  siteUrl: string;
  logoUrl?: string;
  priorityImage?: boolean;
}

export default function PostCard({
  post,
  siteUrl,
  logoUrl,
  priorityImage = false,
}: PostCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const dateLabel = formatPostDate(post.published_at || post.created_at);
  const typeLabel = post.post_type === 'image' ? 'Photo' : 'Text';
  const optimizedSrc = post.image_url ? getOptimizedImageUrl(post.image_url, 1200) : null;
  const profileSrc = resolveBrandProfileSrc(logoUrl);

  return (
    <article className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
      {/* Post Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-white"
          >
            <Image
              src={profileSrc}
              alt="Funny Chobi"
              fill
              placeholder={getImagePlaceholder(profileSrc)}
              sizes="40px"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </Link>
          <div className="min-w-0">
            <Link
              href="/"
              className="block truncate text-sm font-semibold text-neutral-950 hover:underline"
            >
              Funny Chobi
            </Link>
            <div className="flex items-center gap-1.5 text-xs text-neutral-500">
              <time dateTime={post.published_at || post.created_at} className="tabular-nums">
                {dateLabel}
              </time>
              <span aria-hidden="true">·</span>
              <span>{typeLabel}</span>
            </div>
          </div>
        </div>

        <Link
          href={`/post/${post.slug}`}
          aria-label={`Open post ${post.title || post.slug}`}
          className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
        >
          <span>Open</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Image Post Content */}
      {post.post_type === 'image' && (
        <div>
          {post.content.trim() && (
            <p className="px-4 pb-3.5 text-[15px] leading-relaxed text-neutral-900 whitespace-pre-line sm:px-5">
              {post.content}
            </p>
          )}

          <Link
            href={`/post/${post.slug}`}
            className="block border-t border-neutral-100 bg-neutral-50"
          >
            {optimizedSrc && !imageFailed ? (
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <Image
                  src={optimizedSrc}
                  alt={post.content.slice(0, 120) || 'Funny Chobi image post'}
                  fill
                  priority={priorityImage}
                  sizes="(max-width: 768px) 100vw, 680px"
                  className="object-cover transition-transform duration-200 hover:scale-[1.01]"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-neutral-100 px-6 text-center text-neutral-500">
                <ImageOff className="h-7 w-7" aria-hidden="true" />
                <p className="text-xs font-medium">Image preview unavailable</p>
              </div>
            )}
          </Link>
        </div>
      )}

      {/* Text Post Content */}
      {post.post_type === 'text' && (
        <div className="px-4 pb-5 pt-1 sm:px-5">
          {post.title && (
            <h2 className="mb-2.5 font-display text-xl font-bold tracking-tight text-neutral-950">
              <Link href={`/post/${post.slug}`} className="hover:underline">
                {post.title}
              </Link>
            </h2>
          )}
          <div className="text-[16px] leading-[1.68] text-neutral-900 whitespace-pre-line">
            {post.content}
          </div>
        </div>
      )}

      {/* Action Footer */}
      <PostShareControls post={post} siteUrl={siteUrl} variant="card" />
    </article>
  );
}
