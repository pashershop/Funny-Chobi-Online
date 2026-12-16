import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { actionButtonClasses } from '@/components/ui/ActionButton';
import { getSiteConfig } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: {
    absolute: 'Terms & Conditions | Funny Chobi',
  },
  description:
    'Read the Terms & Conditions for using Funny Chobi, covering content ownership, permitted personal use, prohibited activities, external links, and disclaimers.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    type: 'website',
    siteName: 'Funny Chobi',
    title: 'Terms & Conditions | Funny Chobi',
    description:
      'Review the Terms & Conditions governing access, personal sharing, copyright respect, and entertainment content on Funny Chobi.',
    url: '/terms',
  },
  twitter: {
    card: 'summary',
    title: 'Terms & Conditions | Funny Chobi',
    description:
      'Review the Terms & Conditions governing access, personal sharing, and content on Funny Chobi.',
  },
};

export default function TermsPage() {
  const config = getSiteConfig();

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

        <article className="rounded-xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-8">
          <header className="border-b border-neutral-200 pb-5">
            <p className="text-xs font-medium text-neutral-500">Legal &amp; Usage Guidelines</p>
            <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 font-mono text-xs text-neutral-600">
              Last Updated: {config.termsLastUpdated}
            </p>
          </header>

          <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-neutral-800">
            <section aria-labelledby="terms-acceptance" className="space-y-3">
              <h2
                id="terms-acceptance"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing, browsing, downloading, or sharing content from {config.brandName} (
                {config.websiteUrl}), you agree to be bound by these Terms &amp; Conditions. If you
                do not agree with any part of these terms, please discontinue use of the website.
              </p>
            </section>

            <section aria-labelledby="terms-content" className="space-y-3">
              <h2
                id="terms-content"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                2. Website Content
              </h2>
              <p>
                {config.brandName} publishes funny images, entertaining posts, short captions, and
                related lighthearted content curated for general entertainment. Posts are published
                and updated by the website owner without public user submissions or comment threads.
              </p>
            </section>

            <section aria-labelledby="terms-copyright" className="space-y-3">
              <h2
                id="terms-copyright"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                3. Copyright &amp; Ownership
              </h2>
              <p>
                Visitors must respect intellectual property and copyright laws. Original branding,
                site presentation, layout, and original posts published by {config.brandName}{' '}
                remain the property of their respective creator(s).
              </p>
              <p>
                {config.brandName} does not claim ownership over third-party trademarks, external
                media, or third-party creative works that may be referenced or credited where
                applicable. If you are a copyright owner and believe any material on this website
                infringes your rights, please contact us promptly through our Contact page so we
                can review and address the matter.
              </p>
            </section>

            <section aria-labelledby="terms-permitted" className="space-y-3">
              <h2
                id="terms-permitted"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                4. Permitted Use
              </h2>
              <p>
                Subject to applicable laws and third-party rights, visitors are welcome to view,
                copy, share links to, and download publicly available posts from {config.brandName}{' '}
                for personal, non-commercial enjoyment and casual sharing with friends or on social
                media.
              </p>
            </section>

            <section aria-labelledby="terms-prohibited" className="space-y-3">
              <h2
                id="terms-prohibited"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                5. Prohibited Activities
              </h2>
              <p>When using {config.brandName}, you agree not to engage in any of the following:</p>
              <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
                <li>
                  Unauthorized mass copying, automated scraping, or systematic redistribution of
                  website content as your own service
                </li>
                <li>
                  Commercial exploitation, resale, or paid licensing of content obtained from this
                  website without permission from the respective rights holder
                </li>
                <li>
                  Attempting to probe, bypass authentication, disrupt, overload, or abuse the
                  website, its APIs, or its hosting infrastructure
                </li>
                <li>
                  Using content from {config.brandName} for unlawful, defamatory, deceptive, or
                  harmful purposes
                </li>
              </ul>
            </section>

            <section aria-labelledby="terms-external" className="space-y-3">
              <h2
                id="terms-external"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                6. External Links
              </h2>
              <p>
                {config.brandName} may contain links or share actions directing you to external
                websites and social platforms such as Facebook, Instagram, or WhatsApp. We do not
                control or endorse external websites and are not responsible for their content,
                availability, or practices. External platforms operate under their own separate
                terms and privacy policies.
              </p>
            </section>

            <section aria-labelledby="terms-disclaimer" className="space-y-3">
              <h2
                id="terms-disclaimer"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                7. Disclaimer
              </h2>
              <p>
                All posts, captions, and images on {config.brandName} are provided on an
                &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis strictly for
                entertainment and humor purposes. While we aim to keep the website reliable and
                accessible, we make no guarantees that the website will always be uninterrupted,
                timely, secure, or completely free of errors or omissions.
              </p>
            </section>

            <section aria-labelledby="terms-liability" className="space-y-3">
              <h2
                id="terms-liability"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                8. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by applicable law, {config.brandName} and its owner
                shall not be liable for any indirect, incidental, consequential, or special damages,
                or any loss of data or profits arising out of or related to your access to, use of,
                or inability to use the website or any content published on it.
              </p>
            </section>

            <section aria-labelledby="terms-changes" className="space-y-3">
              <h2
                id="terms-changes"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                9. Changes to Terms
              </h2>
              <p>
                {config.brandName} may revise or update these Terms &amp; Conditions whenever
                necessary to reflect website improvements, operational changes, or legal
                considerations. Updated terms become effective once posted on this page with a
                revised &ldquo;Last Updated&rdquo; date.
              </p>
            </section>

            <section aria-labelledby="terms-contact" className="space-y-3">
              <h2
                id="terms-contact"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                10. Contact Us
              </h2>
              <p>
                If you have questions about these Terms &amp; Conditions, copyright concerns, or
                general feedback, please reach out through our{' '}
                <Link
                  href="/contact"
                  className="font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-700"
                >
                  Contact Us
                </Link>{' '}
                page or read our{' '}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-700"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
