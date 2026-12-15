import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Globe, Mail } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { getImagePlaceholder, resolveBrandProfileSrc } from '@/lib/brand-assets';
import { getSiteConfig } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: {
    absolute: 'Contact Us | Funny Chobi',
  },
  description:
    'Get in touch with Funny Chobi via direct email or visit our official Facebook Page for general questions, feedback, or copyright inquiries.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    type: 'website',
    siteName: 'Funny Chobi',
    title: 'Contact Us | Funny Chobi',
    description:
      'Contact Funny Chobi directly via email or connect through our official Facebook Page.',
    url: '/contact',
  },
  twitter: {
    card: 'summary',
    title: 'Contact Us | Funny Chobi',
    description:
      'Contact Funny Chobi directly via email or connect through our official Facebook Page.',
  },
};

export default function ContactPage() {
  const config = getSiteConfig();
  const profileSrc = resolveBrandProfileSrc(config.logoUrl);

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SiteHeader logoUrl={config.logoUrl} />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <section
          aria-labelledby="contact-heading"
          className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-10"
        >
          {/* Brand Welcome Header */}
          <div className="flex flex-col gap-4 border-b border-neutral-200 pb-7 sm:flex-row sm:items-center sm:gap-5">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-white">
              <Image
                src={profileSrc}
                alt="Funny Chobi Logo"
                fill
                priority
                placeholder={getImagePlaceholder(profileSrc)}
                sizes="64px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                Get in Touch
              </p>
              <h1
                id="contact-heading"
                className="mt-1 font-display text-3xl font-bold tracking-tight text-neutral-950"
              >
                Contact {config.brandName}
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-600">
                Have a question, feedback, or a general inquiry about a post on {config.brandName}?
                Reach out directly using our verified channels below.
              </p>
            </div>
          </div>

          {/* Direct Contact Channels */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Public Contact Email */}
            <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-950">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-base font-bold text-neutral-950">
                  Direct Email
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  Best for general feedback, media inquiries, or privacy questions.
                </p>
                <p className="mt-3 break-all font-mono text-sm font-medium text-neutral-950">
                  {config.contactEmail}
                </p>
              </div>

              <a
                href={`mailto:${config.contactEmail}`}
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-neutral-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>

            {/* Facebook Page Link */}
            <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-950">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-base font-bold text-neutral-950">
                  Facebook Page
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  Follow {config.brandName} or connect with our official social page.
                </p>
                <p className="mt-3 break-all font-mono text-xs text-neutral-600">
                  {config.facebookUrl}
                </p>
              </div>

              <a
                href={config.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-950 transition-colors hover:bg-neutral-100"
              >
                <span>Visit Facebook Page</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Simple Contact Information Section */}
          <div className="mt-7 rounded-xl border border-neutral-200 bg-neutral-50 p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-neutral-950">
              Contact Information
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-neutral-500">Publisher</dt>
                <dd className="mt-1 font-semibold text-neutral-950">{config.brandName}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-neutral-500">Website</dt>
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
              <div>
                <dt className="text-xs font-medium text-neutral-500">Public Email</dt>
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
            <p className="mt-4 border-t border-neutral-200 pt-4 text-xs leading-relaxed text-neutral-600">
              Please note: {config.brandName} is an owner-curated publication and does not accept
              user-submitted posts or public comments. For details on how email correspondence and
              hosting logs are handled, read our{' '}
              <Link
                href="/privacy-policy"
                className="font-medium text-neutral-950 underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
