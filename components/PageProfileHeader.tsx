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
import { actionButtonClasses } from '@/components/ui/ActionButton';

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
      <div className="mx-auto max-w-5xl min-w-0 sm:px-6">
        <div id="page-profile-cover-identity">
          {/* Cover Image */}
          <div className="relative aspect-[16/7] w-full max-h-[300px] overflow-hidden border-b border-neutral-200 bg-neutral-100 sm:aspect-[16/5] sm:rounded-b-xl sm:border-x">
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
          <div className="px-4 pt-3 pb-4 sm:px-2 sm:pb-5">
            <div className="flex min-w-0 flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
                {/* Circular Avatar overlapping Cover */}
                <div className="relative -mt-12 h-20 w-20 shrink-0 overflow-hidden rounded-full border-[3px] border-white bg-white ring-1 ring-neutral-200 shadow-xs sm:-mt-14 sm:h-28 sm:w-28">
                  <Image
                    src={profileSrc}
                    alt="Funny Chobi Profile"
                    fill
                    priority
                    fetchPriority="high"
                    loading="eager"
                    placeholder={getImagePlaceholder(profileSrc)}
                    sizes="(max-width: 640px) 80px, 112px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="min-w-0 pb-0.5">
                  <h1 className="font-display text-xl font-bold tracking-tight text-neutral-950 sm:text-[28px] sm:leading-tight">
                    Funny Chobi
                  </h1>
                  <p className="mt-1 max-w-lg text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    Dry humor, absurd everyday frames, and oddly relatable monochrome moments. Curated independently.
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-500">
                    <span>Humor &amp; Visual Wit</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{totalPosts} published posts</span>
                    <span aria-hidden="true">·</span>
                    <span>Photos &amp; Text</span>
                  </div>
                </div>
              </div>

              {/* Compact Page Social Sharing Actions */}
              <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2 md:shrink-0 md:pb-1">
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
                >
                  <span>WhatsApp</span>
                </a>

                <a
                  href={facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
                >
                  <span>Facebook</span>
                </a>

                <button
                  type="button"
                  onClick={handleNativeShare}
                  aria-label="Share Funny Chobi Page"
                  className={actionButtonClasses({ variant: 'primary', size: 'sm' })}
                >
                  <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Facebook Page Style Navigation Tabs */}
        <nav
          aria-label="Page Sections"
          className="flex min-w-0 items-center gap-1 overflow-x-auto border-t border-neutral-200 px-3 sm:px-2"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex h-11 items-center whitespace-nowrap shrink-0 border-b-2 px-3 text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-neutral-950 sm:px-4 sm:text-sm ${
                  isActive
                    ? 'border-neutral-950 font-semibold text-neutral-950'
                    : 'border-transparent font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950'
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
