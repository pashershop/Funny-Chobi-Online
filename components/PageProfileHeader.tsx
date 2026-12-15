'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Link2, Share2 } from 'lucide-react';
import { copyTextSafely } from '@/lib/clipboard';
import {
  getImagePlaceholder,
  resolveBrandCoverSrc,
  resolveBrandProfileSrc,
} from '@/lib/brand-assets';

export type PageTab = 'posts' | 'photos' | 'text' | 'about';

interface PageProfileHeaderProps {
  activeTab: PageTab;
  totalPosts: number;
  logoUrl?: string;
  coverUrl?: string;
  siteUrl: string;
}

const TABS: Array<{ id: PageTab; label: string; href: string }> = [
  { id: 'posts', label: 'Posts', href: '/' },
  { id: 'photos', label: 'Photos', href: '/photos' },
  { id: 'text', label: 'Text Posts', href: '/text-posts' },
  { id: 'about', label: 'About', href: '/about' },
];

const emptySubscribe = () => () => {};

export default function PageProfileHeader({
  activeTab,
  totalPosts,
  logoUrl,
  coverUrl,
  siteUrl,
}: PageProfileHeaderProps) {
  const [copied, setCopied] = useState(false);
  const coverSrc = resolveBrandCoverSrc(coverUrl);
  const profileSrc = resolveBrandProfileSrc(logoUrl);

  const shareUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => siteUrl
  );

  const handleCopyUrl = async () => {
    const ok = await copyTextSafely(shareUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Funny Chobi',
          text: 'Daily monochrome humor, absurd street frames, and dry two-liners.',
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to copying link
      }
    }
    await handleCopyUrl();
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `Funny Chobi — Minimalist Humor Page ${shareUrl}`
  )}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    shareUrl
  )}`;

  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-5xl sm:px-6">
        <div id="page-profile-cover-identity">
          {/* Cover Image */}
          <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-neutral-200 bg-neutral-100 sm:aspect-[16/5] sm:rounded-b-xl sm:border-x">
            <Image
              src={coverSrc}
              alt="Funny Chobi Cover"
              fill
              priority
              fetchPriority="high"
              loading="eager"
              placeholder={getImagePlaceholder(coverSrc)}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Profile Identity Row */}
          <div className="px-4 pb-4 pt-3 sm:px-2">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-5">
              {/* Circular Avatar overlapping Cover */}
              <div className="relative -mt-14 h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white bg-white ring-1 ring-neutral-200 sm:-mt-16 sm:h-32 sm:w-32">
                <Image
                  src={profileSrc}
                  alt="Funny Chobi Profile"
                  fill
                  priority
                  fetchPriority="high"
                  loading="eager"
                  placeholder={getImagePlaceholder(profileSrc)}
                  sizes="(max-width: 640px) 96px, 128px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="pb-1">
                <h1 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                  Funny Chobi
                </h1>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-neutral-600">
                  Dry humor, absurd everyday frames, and oddly relatable monochrome moments. Curated & published independently.
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500">
                  <span>Humor &amp; Visual Wit</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{totalPosts} published posts</span>
                  <span aria-hidden="true">·</span>
                  <span>Text &amp; Photos</span>
                </div>
              </div>
            </div>

            {/* Page Social Sharing Links */}
            <div className="flex flex-wrap items-center gap-2 pb-1">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-950 transition-colors hover:bg-neutral-100"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Page Link</span>
                  </>
                )}
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center whitespace-nowrap shrink-0 rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950"
              >
                WhatsApp
              </a>

              <a
                href={facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center whitespace-nowrap shrink-0 rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950"
              >
                Facebook
              </a>

              <button
                type="button"
                onClick={handleNativeShare}
                aria-label="Share Funny Chobi Page"
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-neutral-950 bg-neutral-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
        </div>

          {/* Facebook Page Navigation Tabs */}
          <nav
            aria-label="Page Sections"
            className="mt-1 flex items-center gap-1 overflow-x-auto border-t border-neutral-200 px-4 pt-1 sm:px-2"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 border-b-2 px-4 text-sm transition-colors duration-150 ${
                    isActive
                      ? 'border-neutral-950 font-semibold text-neutral-950'
                      : 'border-transparent font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
      </div>
    </section>
  );
}
