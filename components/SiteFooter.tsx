import Link from 'next/link';
import { getSiteConfig } from '@/lib/site-config';

export default function SiteFooter() {
  const year = new Date().getUTCFullYear();
  const config = getSiteConfig();

  return (
    <footer className="mt-16 border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          {/* Brand Identity & About Summary */}
          <div className="max-w-sm space-y-1.5">
            <Link
              href="/"
              className="inline-block font-display text-base font-bold tracking-tight text-neutral-950 hover:underline"
            >
              {config.brandName}
            </Link>
            <p className="text-xs leading-relaxed text-neutral-600">
              Independent minimalist humor page featuring curated monochrome image posts and dry two-liners.
            </p>
          </div>

          {/* Responsive Navigation & Social Links */}
          <nav
            aria-label="Footer Links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-neutral-600"
          >
            <Link
              href="/"
              className="whitespace-nowrap transition-colors hover:text-neutral-950 hover:underline"
            >
              Home
            </Link>
            <Link
              href="/photos"
              className="whitespace-nowrap transition-colors hover:text-neutral-950 hover:underline"
            >
              Photos
            </Link>
            <Link
              href="/text-posts"
              className="whitespace-nowrap transition-colors hover:text-neutral-950 hover:underline"
            >
              Text Posts
            </Link>
            <Link
              href="/about"
              className="whitespace-nowrap transition-colors hover:text-neutral-950 hover:underline"
            >
              About
            </Link>
            <Link
              href="/privacy-policy"
              className="whitespace-nowrap transition-colors hover:text-neutral-950 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="whitespace-nowrap transition-colors hover:text-neutral-950 hover:underline"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/contact"
              className="whitespace-nowrap transition-colors hover:text-neutral-950 hover:underline"
            >
              Contact Us
            </Link>
            <a
              href={config.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-neutral-950 hover:underline"
            >
              Facebook
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-neutral-100 pt-5 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {config.brandName}. All rights reserved.</p>
          <a
            href={`mailto:${config.contactEmail}`}
            className="w-fit font-mono text-[11px] text-neutral-600 transition-colors hover:text-neutral-950 hover:underline"
          >
            {config.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
