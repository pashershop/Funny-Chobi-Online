import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Globe, Mail } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { actionButtonClasses } from '@/components/ui/ActionButton';
import { getImagePlaceholder, resolveBrandProfileSrc } from '@/lib/brand-assets';
import { getSiteConfig } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: {
    absolute: 'যোগাযোগ | Funny Chobi',
  },
  description:
    'যেকোনো প্রশ্ন, মতামত বা কপিরাইট সংক্রান্ত তথ্যের জন্য সরাসরি ইমেইল বা Facebook পেজের মাধ্যমে Funny Chobi-এর সাথে যোগাযোগ করুন।',
  keywords: ['Funny Chobi যোগাযোগ', 'বাংলা মিম পেজ যোগাযোগ', 'যোগাযোগ ইমেইল'],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    siteName: 'Funny Chobi',
    title: 'যোগাযোগ | Funny Chobi',
    description:
      'সরাসরি ইমেইল অথবা আমাদের অফিসিয়াল Facebook পেজের মাধ্যমে Funny Chobi-এর সাথে যোগাযোগ করুন।',
    url: '/contact',
  },
  twitter: {
    card: 'summary',
    title: 'যোগাযোগ | Funny Chobi',
    description:
      'সরাসরি ইমেইল অথবা আমাদের অফিসিয়াল Facebook পেজের মাধ্যমে Funny Chobi-এর সাথে যোগাযোগ করুন।',
  },
};

export default function ContactPage() {
  const config = getSiteConfig();
  const profileSrc = resolveBrandProfileSrc(config.logoUrl);

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SiteHeader logoUrl={config.logoUrl} />

      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-5">
          <Link
            href="/"
            className={actionButtonClasses({ variant: 'ghost', size: 'sm', className: '-ml-2.5' })}
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>হোমে ফিরে যান</span>
          </Link>
        </div>

        <section
          aria-labelledby="contact-heading"
          className="rounded-xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-8"
        >
          {/* Brand Welcome Header */}
          <div className="flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-center sm:gap-5">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-white sm:h-16 sm:w-16">
              <Image
                src={profileSrc}
                alt="Funny Chobi লোগো"
                fill
                priority
                placeholder={getImagePlaceholder(profileSrc)}
                sizes="64px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-neutral-500">সরাসরি যোগাযোগ</p>
              <h1
                id="contact-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
              >
                {config.brandName}-এর সাথে যোগাযোগ করুন
              </h1>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-neutral-600">
                {config.brandName}-এ প্রকাশিত কোনো পোস্ট নিয়ে আপনার কোনো প্রশ্ন, পরামর্শ বা কপিরাইট সংক্রান্ত বিষয় থাকলে নিচের মাধ্যমগুলোর যেকোনো একটিতে যোগাযোগ করতে পারেন।
              </p>
            </div>
          </div>

          {/* Direct Contact Channels */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Public Contact Email */}
            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5">
              <div className="min-w-0">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-950">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="mt-3.5 font-display text-base font-bold text-neutral-950">
                  সরাসরি ইমেইল
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  সাধারণ মতামত, মিডিয়া জিজ্ঞাসা বা গোপনীয়তা সংক্রান্ত প্রশ্নের জন্য ইমেইল করুন।
                </p>
                <p className="mt-3 break-all font-mono text-xs font-medium text-neutral-950 sm:text-sm">
                  {config.contactEmail}
                </p>
              </div>

              <div className="mt-4">
                <a
                  href={`mailto:${config.contactEmail}`}
                  className={actionButtonClasses({ variant: 'primary', size: 'sm' })}
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>ইমেইল পাঠান</span>
                </a>
              </div>
            </div>

            {/* Facebook Page Link */}
            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5">
              <div className="min-w-0">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-950">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="mt-3.5 font-display text-base font-bold text-neutral-950">
                  Facebook পেজ
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  নতুন পোস্ট ও আপডেটের জন্য আমাদের অফিসিয়াল Facebook পেজে যুক্ত থাকুন।
                </p>
                <p className="mt-3 break-all font-mono text-xs text-neutral-600">
                  {config.facebookUrl}
                </p>
              </div>

              <div className="mt-4">
                <a
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
                >
                  <span>Facebook পেজ দেখুন</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Simple Contact Information Section */}
          <div className="mt-6 border-t border-neutral-200 pt-6">
            <h2 className="font-display text-base font-bold text-neutral-950">
              যোগাযোগের তথ্য
            </h2>
            <dl className="mt-3 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
              <div className="min-w-0">
                <dt className="text-xs font-medium text-neutral-500">প্রকাশক</dt>
                <dd className="mt-1 font-semibold text-neutral-950">{config.brandName}</dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs font-medium text-neutral-500">ওয়েবসাইট</dt>
                <dd className="mt-1">
                  <a
                    href={config.websiteUrl}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-900 underline underline-offset-4 hover:text-neutral-950"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="break-all">{config.websiteUrl}</span>
                  </a>
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs font-medium text-neutral-500">পাবলিক ইমেইল</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${config.contactEmail}`}
                    className="break-all font-mono text-xs text-neutral-900 underline underline-offset-4 hover:text-neutral-950"
                  >
                    {config.contactEmail}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mt-4 border-t border-neutral-100 pt-4 text-xs leading-relaxed text-neutral-600">
              দয়া করে লক্ষ্য করুন: {config.brandName} একটি মালিক-পরিচালিত প্রকাশনা এবং এখানে ভিজিটররা সরাসরি পোস্ট বা মন্তব্য জমা দিতে পারেন না। ইমেইল ও সার্ভার তথ্য কীভাবে প্রক্রিয়াকৃত হয় তা জানতে আমাদের{' '}
              <Link
                href="/privacy-policy"
                className="font-medium text-neutral-950 underline underline-offset-4"
              >
                গোপনীয়তা নীতি
              </Link>{' '}
              এবং{' '}
              <Link
                href="/terms"
                className="font-medium text-neutral-950 underline underline-offset-4"
              >
                শর্তাবলী
              </Link>{' '}
              পড়ুন।
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
