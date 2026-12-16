'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ImageOff } from 'lucide-react';
import type { Post } from '@/types/post';
import { formatPostDate, getOptimizedImageUrl } from '@/lib/slug';
import PostShareControls from '@/components/PostShareControls';
import { getImagePlaceholder, resolveBrandProfileSrc } from '@/lib/brand-assets';
import { actionButtonClasses } from '@/components/ui/ActionButton';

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
  const typeLabel = post.post_type === 'image' ? 'ছবি' : 'টেক্সট পোস্ট';
  const optimizedSrc = post.image_url ? getOptimizedImageUrl(post.image_url, 1200) : null;
  const profileSrc = resolveBrandProfileSrc(logoUrl);

  return (
    <article className="min-w-0 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      {/* Post Header */}
      <header className="flex min-w-0 items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-white"
          >
            <Image
              src={profileSrc}
              alt="Funny Chobi"
              fill
              placeholder={getImagePlaceholder(profileSrc)}
              sizes="36px"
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
          aria-label={`পোস্ট খুলুন: ${post.title || post.slug}`}
          className={actionButtonClasses({ variant: 'ghost', size: 'xs' })}
        >
          <span>খুলুন</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </header>

      {/* Image Post Content */}
      {post.post_type === 'image' && (
        <div className="min-w-0">
          {post.content.trim() && (
            <p className="break-words px-4 pb-3.5 text-[15px] leading-relaxed text-neutral-900 whitespace-pre-line sm:px-5">
              {post.content}
            </p>
          )}

          <Link
            href={`/post/${post.slug}`}
            className="block border-t border-neutral-100 bg-neutral-50"
          >
            {optimizedSrc && !imageFailed ? (
              <div className="w-full overflow-hidden bg-neutral-50">
                <Image
                  src={optimizedSrc}
                  alt={post.content.slice(0, 120) || 'Funny Chobi মজার ছবির পোস্ট'}
                  width={1200}
                  height={900}
                  priority={priorityImage}
                  sizes="(max-width: 768px) 100vw, 680px"
                  className="h-auto max-h-[540px] w-full object-contain"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-neutral-50 px-6 text-center text-neutral-500">
                <ImageOff className="h-6 w-6" aria-hidden="true" />
                <p className="text-xs font-medium">ছবির প্রিভিউ পাওয়া যায়নি</p>
              </div>
            )}
          </Link>
        </div>
      )}

      {/* Text Post Content */}
      {post.post_type === 'text' && (
        <div className="min-w-0 px-4 pt-0.5 pb-4 sm:px-5 sm:pb-5">
          {post.title && (
            <h2 className="mb-2 break-words font-display text-lg font-bold tracking-tight text-neutral-950 sm:text-xl">
              <Link href={`/post/${post.slug}`} className="hover:underline">
                {post.title}
              </Link>
            </h2>
          )}
          <div className="break-words text-[15px] leading-[1.68] text-neutral-900 whitespace-pre-line sm:text-[16px]">
            {post.content}
          </div>
        </div>
      )}

      {/* Action Toolbar */}
      <PostShareControls post={post} siteUrl={siteUrl} variant="card" />
    </article>
  );
}
