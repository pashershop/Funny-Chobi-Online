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
    absolute: 'Privacy Policy | Funny Chobi',
  },
  description:
    'Read the Funny Chobi Privacy Policy covering visitor access, hosting logs, Cloudinary image delivery, owner-only admin sessions, and external links.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    type: 'website',
    siteName: 'Funny Chobi',
    title: 'Privacy Policy | Funny Chobi',
    description:
      'Learn how Funny Chobi handles technical request data, hosting infrastructure, image delivery, and external social sharing links.',
    url: '/privacy-policy',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy | Funny Chobi',
    description:
      'Learn how Funny Chobi handles technical request data, hosting infrastructure, and image delivery.',
  },
};

export default function PrivacyPolicyPage() {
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
            <p className="text-xs font-medium text-neutral-500">Legal &amp; Transparency</p>
            <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
              Privacy Policy
            </h1>
            <p className="mt-2 font-mono text-xs text-neutral-600">
              Last Updated: {config.privacyPolicyLastUpdated}
            </p>
          </header>

          <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-neutral-800">
            <section aria-labelledby="section-introduction" className="space-y-3">
              <h2
                id="section-introduction"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Introduction
              </h2>
              <p>
                Welcome to {config.brandName} ({config.websiteUrl}). {config.brandName} is an
                independent, minimalist publishing website featuring curated humor posts and
                monochrome images. This Privacy Policy explains what technical information may be
                processed when you visit our website, how external infrastructure providers operate,
                and how you can contact us with questions.
              </p>
            </section>

            <section aria-labelledby="section-info-collect" className="space-y-3">
              <h2
                id="section-info-collect"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Information We Collect
              </h2>
              <p>
                {config.brandName} is built for direct public reading and browsing. Visitors do not
                need to register, sign in, or create user accounts to view posts, download images,
                copy text, or share post URLs.
              </p>
              <p>
                Visitors cannot publish posts, upload media, or submit comments on the website.
                Because there are no public submission forms, user profiles, or comment threads,
                we do not ask public visitors to submit personal details such as names, phone
                numbers, or account passwords.
              </p>
              <p>
                If you choose to reach out to us directly by email, we will receive the email
                address you send from and the contents of your message so that we can respond.
              </p>
            </section>

            <section aria-labelledby="section-auto-info" className="space-y-3">
              <h2
                id="section-auto-info"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Automatically Collected Information
              </h2>
              <p>
                Like most websites on the internet, when your browser requests a page, image, or
                file download from {config.brandName}, our hosting and network infrastructure
                providers may automatically receive and temporarily process standard technical
                request information. This can include:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
                <li>Your IP address and approximate network region derived from it</li>
                <li>Browser type, device operating system, and screen/request headers</li>
                <li>The requested page URL, referring page, and date/time of the request</li>
                <li>Server error diagnostics and abuse-prevention request logs</li>
              </ul>
              <p>
                We do not run behavioral analytics dashboards or build personal visitor profiles
                from these technical server logs.
              </p>
            </section>

            <section aria-labelledby="section-cookies" className="space-y-3">
              <h2
                id="section-cookies"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Cookies and Similar Technologies
              </h2>
              <p>
                Public visitors are not required to accept advertising or tracking cookies to use{' '}
                {config.brandName}. We do not use advertising networks, third-party ad tracking
                pixels, or marketing analytics cookies.
              </p>
              <p>
                Authentication cookies are used strictly for the website owner&apos;s private
                administrator dashboard to keep an authorized owner signed in. Hosting and security
                providers may also set strictly necessary technical cookies or tokens when required
                for network security, DDoS protection, or bot mitigation.
              </p>
            </section>

            <section aria-labelledby="section-third-party" className="space-y-3">
              <h2
                id="section-third-party"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Third-Party Services
              </h2>
              <p>
                To serve pages reliably, store published content, and deliver images efficiently,{' '}
                {config.brandName} relies on trusted infrastructure and media hosting providers.
                When your browser loads pages or images, requests pass through these services as
                part of normal web delivery.
              </p>
            </section>

            <section aria-labelledby="section-cloudflare" className="space-y-3">
              <h2
                id="section-cloudflare"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Cloudflare Services
              </h2>
              <p>
                {config.brandName} is hosted and served using Cloudflare Workers and Cloudflare
                network infrastructure, with published post data stored in Cloudflare D1. Cloudflare
                processes incoming web traffic to route requests, deliver static assets, protect
                against malicious traffic, and maintain uptime. In doing so, Cloudflare may log
                standard connection metadata such as IP addresses, security events, and HTTP
                request logs in accordance with Cloudflare&apos;s own privacy practices.
              </p>
            </section>

            <section aria-labelledby="section-cloudinary" className="space-y-3">
              <h2
                id="section-cloudinary"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Cloudinary Image Hosting
              </h2>
              <p>
                When image posts are hosted via Cloudinary, image files are delivered through
                Cloudinary&apos;s content delivery network. When your browser loads or downloads an
                image hosted on Cloudinary, Cloudinary receives the standard HTTP request metadata
                needed to deliver the image file (such as your IP address and user-agent header),
                subject to Cloudinary&apos;s privacy policy.
              </p>
            </section>

            <section aria-labelledby="section-social-links" className="space-y-3">
              <h2
                id="section-social-links"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                External Social Media Links
              </h2>
              <p>
                {config.brandName} includes share buttons and external links to third-party social
                platforms such as Facebook, Instagram, and WhatsApp, as well as links to our
                official social pages. Clicking those links takes you off {config.brandName} to
                external platforms that we do not control. Each external platform operates under its
                own terms and privacy policy, and we encourage you to review their policies before
                sharing information there.
              </p>
            </section>

            <section aria-labelledby="section-use-info" className="space-y-3">
              <h2
                id="section-use-info"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                How We Use Information
              </h2>
              <p>Technical and communication information processed by the site is used solely to:</p>
              <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
                <li>Deliver web pages, text posts, and image downloads reliably</li>
                <li>Protect the website and owner studio against abuse, spam, or unauthorized access</li>
                <li>Diagnose technical errors and maintain service stability</li>
                <li>Reply to direct inquiries sent to our public contact email</li>
              </ul>
            </section>

            <section aria-labelledby="section-security" className="space-y-3">
              <h2
                id="section-security"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Data Security
              </h2>
              <p>
                We apply reasonable technical safeguards appropriate for an independent content
                publishing site, including HTTPS encryption in transit, hashed owner credentials,
                rate-limited login endpoints, and HTTP-only session cookies restricted to owner
                administration. No method of internet transmission or electronic storage is
                completely immune from risk, so absolute security cannot be guaranteed.
              </p>
            </section>

            <section aria-labelledby="section-children" className="space-y-3">
              <h2
                id="section-children"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Children&apos;s Privacy
              </h2>
              <p>
                {config.brandName} is a general-audience humor website and is not directed at
                children under the age of 13. We do not knowingly collect personal information from
                children through accounts, registration forms, or interactive user submissions. If a
                parent or guardian believes a child has sent personal information to us via email,
                please contact us so we can delete that correspondence.
              </p>
            </section>

            <section aria-labelledby="section-changes" className="space-y-3">
              <h2
                id="section-changes"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Changes to This Privacy Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time to reflect operational,
                technical, or service updates. Whenever changes are made, the &ldquo;Last
                Updated&rdquo; date at the top of this page will be revised accordingly.
              </p>
            </section>

            <section aria-labelledby="section-contact" className="space-y-3">
              <h2
                id="section-contact"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                Contact Information
              </h2>
              <p>
                If you have any questions about this Privacy Policy or how {config.brandName}{' '}
                operates, please reach out directly:
              </p>
              <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-800">
                <p>
                  <span className="font-semibold text-neutral-950">Email: </span>
                  <a
                    href={`mailto:${config.contactEmail}`}
                    className="font-mono underline underline-offset-4 hover:text-neutral-950"
                  >
                    {config.contactEmail}
                  </a>
                </p>
                <p className="mt-2">
                  <span className="font-semibold text-neutral-950">Contact Page: </span>
                  <Link
                    href="/contact"
                    className="underline underline-offset-4 hover:text-neutral-950"
                  >
                    {config.websiteUrl}/contact
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
