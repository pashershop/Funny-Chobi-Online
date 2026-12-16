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
  title: 'পরিচিতি',
  description:
    'Funny Chobi সম্পর্কে জানুন — বাংলাদেশের দর্শকদের জন্য নির্মিত মজার ছবি, বাংলা মিম ও হাসির পোস্টের স্বাধীন প্রকাশনা।',
  keywords: ['Funny Chobi পরিচিতি', 'বাংলা মিম পেজ', 'হাসুন শেয়ার করুন'],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    siteName: 'Funny Chobi',
    title: 'পরিচিতি — Funny Chobi',
    description:
      'Funny Chobi সম্পর্কে জানুন — হাসুন, শেয়ার করুন! বাংলাদেশের মজার ছবি ও হাসির পোস্টের পরিচ্ছন্ন ঠিকানা।',
    url: '/about',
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
              Funny Chobi সম্পর্কে
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-700">
              Funny Chobi বাংলাদেশের মানুষের দৈনন্দিন জীবনের হাস্যরস, বাংলা মিম, মজার ছবি এবং ছোট ছোট হাসির পোস্ট নিয়ে তৈরি একটি স্বাধীন ও ঝামেলামুক্ত প্রকাশনা। অযথা পপআপ বা জটিল কমেন্ট সেকশনের বদলে এখানে প্রতিটি পোস্ট যত্নসহকারে সাজানো হয়, যাতে আপনি সহজেই উপভোগ করতে ও শেয়ার করতে পারেন।
            </p>
          </div>

          <div className="border-t border-neutral-100 pt-5">
            <h3 className="font-display text-base font-bold text-neutral-950">
              এখানে যা করতে পারবেন
            </h3>
            <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-700">
              <li>নতুন থেকে পুরোনো ক্রমানুসারে বাংলা মজার ছবি, মিম ও ছোট হাসির পোস্ট পড়ুন।</li>
              <li>এক ক্লিকেই পরিষ্কার ও পূর্ণ রেজোলিউশনের ছবি ডাউনলোড করুন।</li>
              <li>সহজে লেখা বা ক্যাপশন কপি করুন এবং WhatsApp ও Facebook-এ সরাসরি শেয়ার করুন।</li>
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-neutral-100 pt-5">
            <div>
              <p className="font-mono text-xl font-medium tabular-nums text-neutral-950 sm:text-2xl">
                {counts.total}
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">প্রকাশিত পোস্ট</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium tabular-nums text-neutral-950 sm:text-2xl">
                {counts.image}
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">ছবির পোস্ট</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium tabular-nums text-neutral-950 sm:text-2xl">
                {counts.text}
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">টেক্সট পোস্ট</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-5">
            <Link href="/" className={actionButtonClasses({ variant: 'primary', size: 'sm' })}>
              সর্বশেষ পোস্ট দেখুন
            </Link>
            <Link href="/photos" className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}>
              ছবিগুলো দেখুন
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
