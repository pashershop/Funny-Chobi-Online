import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PageProfileHeader from '@/components/PageProfileHeader';
import { actionButtonClasses } from '@/components/ui/ActionButton';
import { getEnvVar, getSiteUrl } from '@/lib/cloudflare';
import { getPublishedCounts } from '@/lib/db';
import { getSiteConfig } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Funny Chobi — an independent minimalist humor page built for crisp visual jokes and shareable two-liners.',
  alternates: {
    canonical: '/about',
  },
};

export default async function AboutPage() {
  const counts = await getPublishedCounts();
  const siteUrl = getSiteUrl();
  const siteConfig = getSiteConfig();
  const logoUrl =
    getEnvVar('NEXT_PUBLIC_LOGO_URL') || '/assets/aistudio/profile_transparent_2048_56f4505c.png';
  const coverUrl = getEnvVar('NEXT_PUBLIC_COVER_URL') || '/images/cover-funny-chobi.jpg';

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SiteHeader logoUrl={logoUrl} hideWhenProfileVisible />
      <PageProfileHeader
        activeTab="about"
        totalPosts={counts.total}
        logoUrl={logoUrl}
        coverUrl={coverUrl}
        instagramUrl={siteConfig.instagramUrl}
        siteUrl={siteUrl}
      />

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mx-auto max-w-2xl space-y-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-8">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
              About Funny Chobi
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-700">
              Funny Chobi is an independent, distraction-free humor publishing page. Instead of noisy comment threads, algorithmic feeds, or popups, every post is edited and published directly by the page owner in crisp black and white.
            </p>
          </div>

          <div className="border-t border-neutral-100 pt-5">
            <h3 className="font-display text-base font-bold text-neutral-950">
              What you can do here
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-neutral-700">
              <li>Browse reverse-chronological photo jokes and short text posts.</li>
              <li>Download high-resolution images cleanly with one click.</li>
              <li>Copy formatted text posts or direct links to share on WhatsApp and Facebook.</li>
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-neutral-100 pt-5">
            <div>
              <p className="font-mono text-xl font-medium tabular-nums text-neutral-950 sm:text-2xl">
                {counts.total}
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">Published Posts</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium tabular-nums text-neutral-950 sm:text-2xl">
                {counts.image}
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">Photo Posts</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium tabular-nums text-neutral-950 sm:text-2xl">
                {counts.text}
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">Text Posts</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-5">
            <Link href="/" className={actionButtonClasses({ variant: 'primary', size: 'sm' })}>
              Browse Latest Posts
            </Link>
            <Link href="/photos" className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}>
              Explore Photos
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
