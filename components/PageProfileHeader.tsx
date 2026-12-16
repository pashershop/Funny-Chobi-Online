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
  instagramUrl?: string;
  siteUrl: string;
}

const TABS: Array<{ id: PageTab; label: string; href: string }> = [
  { id: 'posts', label: 'পোস্ট', href: '/' },
  { id: 'photos', label: 'ছবি', href: '/photos' },
  { id: 'text', label: 'টেক্সট পোস্ট', href: '/text-posts' },
  { id: 'about', label: 'পরিচিতি', href: '/about' },
];

const emptySubscribe = () => () => {};

export default function PageProfileHeader({
  activeTab,
  totalPosts,
  logoUrl,
  coverUrl,
  instagramUrl = 'https://www.instagram.com/funnychobi',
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
          title: 'Funny Chobi — হাসুন, শেয়ার করুন!',
          text: 'মজার বাংলা ছবি, মিম ও ছোট হাসির পোস্ট দেখুন Funny Chobi-তে।',
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to copying link
      }
    }
    await handleCopyUrl();
  };

  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    shareUrl
  )}`;
  const compactButtonClass = 'h-8 px-2.5 text-[11px] gap-1 sm:h-9 sm:px-3 sm:text-xs sm:gap-1.5';

  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-5xl min-w-0 sm:px-6">
        <div id="page-profile-cover-identity">
          {/* Cover Image */}
          <div className="relative aspect-[16/7] w-full max-h-[300px] overflow-hidden border-b border-neutral-200 bg-neutral-100 sm:aspect-[16/5] sm:rounded-b-xl sm:border-x">
            <Image
              src={coverSrc}
              alt="Funny Chobi কভার ছবি"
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
          <div className="px-4 pt-2 pb-4 sm:px-2 sm:pb-5">
            <div className="flex min-w-0 flex-col gap-3.5 md:flex-row md:items-end md:justify-between">
              <div className="min-w-0">
                <div className="flex min-w-0 items-end gap-3.5 sm:gap-4">
                  {/* Circular Avatar overlapping Cover */}
                  <div className="relative -mt-10 h-20 w-20 shrink-0 overflow-hidden rounded-full border-[3px] border-white bg-white ring-1 ring-neutral-200 shadow-xs sm:-mt-14 sm:h-28 sm:w-28">
                    <Image
                      src={profileSrc}
                      alt="Funny Chobi প্রোফাইল ছবি"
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

                  {/* Brand Name + Location strictly on the right of profile picture */}
                  <div className="min-w-0 pb-1">
                    <h1 className="truncate font-display text-xl font-bold tracking-tight text-neutral-950 sm:text-[28px] sm:leading-tight">
                      Funny Chobi
                    </h1>
                    <p className="mt-0.5 text-xs font-medium text-neutral-500">
                      অনলাইন • বাংলাদেশ
                    </p>
                  </div>
                </div>

                <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-neutral-700 sm:text-sm">
                  😄 হাসির দুনিয়ায় স্বাগতম! মজার ছবি, হাসির পোস্ট আর বিনোদনের নতুন ঠিকানা। প্রতিদিন উপভোগ করুন মজার সব কনটেন্ট। হাসুন, শেয়ার করুন, আনন্দ ছড়িয়ে দিন!
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-500">
                  <span>হাসুন, শেয়ার করুন!</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{totalPosts}টি প্রকাশিত পোস্ট</span>
                  <span aria-hidden="true">·</span>
                  <span>ছবি ও টেক্সট</span>
                </div>
              </div>

              {/* Compact Page Social & Share Actions */}
              <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2 md:shrink-0 md:flex-nowrap md:pb-1">
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className={actionButtonClasses({
                    variant: 'secondary',
                    size: 'sm',
                    className: compactButtonClass,
                  })}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>কপি হয়েছে</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>লিঙ্ক কপি</span>
                    </>
                  )}
                </button>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={actionButtonClasses({
                    variant: 'secondary',
                    size: 'sm',
                    className: compactButtonClass,
                  })}
                >
                  <span>Instagram</span>
                </a>

                <div className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <a
                    href={facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={actionButtonClasses({
                      variant: 'secondary',
                      size: 'sm',
                      className: compactButtonClass,
                    })}
                  >
                    <span>Facebook</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleNativeShare}
                    aria-label="Funny Chobi পেজ শেয়ার করুন"
                    className={actionButtonClasses({
                      variant: 'primary',
                      size: 'sm',
                      className: compactButtonClass,
                    })}
                  >
                    <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>শেয়ার</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Facebook Page Style Navigation Tabs */}
        <nav
          aria-label="পেজের বিভাগসমূহ"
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
