'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Menu, Share2, X } from 'lucide-react';
import { copyTextSafely } from '@/lib/clipboard';
import { getImagePlaceholder, resolveBrandProfileSrc } from '@/lib/brand-assets';

interface SiteHeaderProps {
  logoUrl?: string;
  hideWhenProfileVisible?: boolean;
}

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/photos', label: 'Photos' },
  { href: '/text-posts', label: 'Text Posts' },
  { href: '/about', label: 'About' },
];

export default function SiteHeader({
  logoUrl,
  hideWhenProfileVisible = false,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedPage, setCopiedPage] = useState(false);
  const [scrolledPastProfile, setScrolledPastProfile] = useState(false);
  const profileSrc = resolveBrandProfileSrc(logoUrl);

  useEffect(() => {
    if (!hideWhenProfileVisible) return;

    const target = document.getElementById('page-profile-cover-identity');
    if (!target) return;

    const updateFromRect = () => {
      const rect = target.getBoundingClientRect();
      const past = rect.bottom <= 0;
      setScrolledPastProfile(past);
      if (!past) {
        setMobileMenuOpen(false);
      }
    };

    updateFromRect();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const past = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
        setScrolledPastProfile(past);
        if (!past) {
          setMobileMenuOpen(false);
        }
      },
      { threshold: 0 }
    );

    observer.observe(target);
    window.addEventListener('scroll', updateFromRect, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateFromRect);
    };
  }, [hideWhenProfileVisible]);

  const isVisible = !hideWhenProfileVisible || scrolledPastProfile;

  const handleSharePage = async () => {
    const url = typeof window !== 'undefined' ? window.location.origin : '';
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Funny Chobi',
          text: 'Check out Funny Chobi — curated funny images and dry two-liners.',
          url,
        });
        return;
      } catch {
        // User cancelled or native share unsupported in frame; fall back to clipboard
      }
    }

    if (url) {
      const ok = await copyTextSafely(url);
      if (ok) {
        setCopiedPage(true);
        setTimeout(() => setCopiedPage(false), 2000);
      }
    }
  };

  return (
    <header
      aria-hidden={!isVisible}
      className={
        hideWhenProfileVisible
          ? `fixed top-0 right-0 left-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-xs transition-all duration-150 ${
              isVisible
                ? 'visible pointer-events-auto translate-y-0 opacity-100'
                : 'invisible pointer-events-none -translate-y-full opacity-0'
            }`
          : 'sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-xs'
      }
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Brand mark (compatible with custom logo image) */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
        >
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-white">
            <Image
              src={profileSrc}
              alt="Funny Chobi Logo"
              fill
              priority
              placeholder={getImagePlaceholder(profileSrc)}
              sizes="32px"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-neutral-950">
            Funny Chobi
          </span>
        </Link>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 py-1 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950 ${
                  isActive
                    ? 'border-b-2 border-neutral-950 font-semibold text-neutral-950'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action on desktop + mobile toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleSharePage}
            className="hidden min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-neutral-950 bg-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 md:inline-flex"
          >
            {copiedPage ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Share Page</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-neutral-200 text-neutral-950 transition-colors hover:bg-neutral-100 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            className="border-t border-neutral-200 bg-white px-4 py-3 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-md px-3 text-sm ${
                      isActive
                        ? 'bg-neutral-100 font-semibold text-neutral-950'
                        : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  handleSharePage();
                  setMobileMenuOpen(false);
                }}
                className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-neutral-950 px-4 text-sm font-semibold text-white"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>{copiedPage ? 'Link Copied' : 'Share Page'}</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
