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

      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-5">
          <Link
            href="/"
            className={actionButtonClasses({ variant: 'ghost', size: 'sm', className: '-ml-2.5' })}
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Back to Home</span>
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
                alt="Funny Chobi Logo"
                fill
                priority
                placeholder={getImagePlaceholder(profileSrc)}
                sizes="64px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-neutral-500">Get in Touch</p>
              <h1
                id="contact-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
              >
                Contact {config.brandName}
              </h1>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-neutral-600">
                Have a question, feedback, or a general inquiry about a post on {config.brandName}?
                Reach out directly using our verified channels below.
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
                  Direct Email
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  Best for general feedback, media inquiries, or privacy questions.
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
                  <span>Send Email</span>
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
                  Facebook Page
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  Follow {config.brandName} or connect with our official social page.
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
                  <span>Visit Facebook Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Simple Contact Information Section */}
          <div className="mt-6 border-t border-neutral-200 pt-6">
            <h2 className="font-display text-base font-bold text-neutral-950">
              Contact Information
            </h2>
            <dl className="mt-3 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
              <div className="min-w-0">
                <dt className="text-xs font-medium text-neutral-500">Publisher</dt>
                <dd className="mt-1 font-semibold text-neutral-950">{config.brandName}</dd>
              </div>
              <div className="min-w-0">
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
              <div className="min-w-0">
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
            <p className="mt-4 border-t border-neutral-100 pt-4 text-xs leading-relaxed text-neutral-600">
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
