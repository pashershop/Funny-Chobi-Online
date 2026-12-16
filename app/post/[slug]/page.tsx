import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PostShareControls from '@/components/PostShareControls';
import { actionButtonClasses } from '@/components/ui/ActionButton';
import { getImagePlaceholder, resolveBrandProfileSrc } from '@/lib/brand-assets';
import { getEnvVar, getSiteUrl } from '@/lib/cloudflare';
import { getPublishedPostBySlug } from '@/lib/db';
import { formatPostDate, getOptimizedImageUrl, truncateText } from '@/lib/slug';

export const dynamic = 'force-dynamic';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  const siteUrl = getSiteUrl();

  if (!post) {
    return {
      title: 'পোস্ট খুঁজে পাওয়া যায়নি',
      description: 'Funny Chobi-এর এই পোস্টটি পাওয়া যায়নি।',
    };
  }

  const rawHeadline =
    post.title || truncateText(post.content, 54) || 'Funny Chobi পোস্ট';
  const title = rawHeadline;
  const description = truncateText(post.content, 155);
  const canonicalUrl = `${siteUrl}/post/${post.slug}`;
  const ogImage =
    post.post_type === 'image' && post.image_url
      ? getOptimizedImageUrl(post.image_url, 1200)
      : `${siteUrl}/images/cover-funny-chobi.jpg`;

  return {
    title,
    description,
    alternates: {
      canonical: `/post/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      locale: 'bn_BD',
      siteName: 'Funny Chobi',
      title: `${title} — Funny Chobi`,
      description,
      url: canonicalUrl,
      publishedTime: post.published_at || post.created_at,
      modifiedTime: post.updated_at,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 900,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — Funny Chobi`,
      description,
      images: [ogImage],
    },
  };
}

export default async function PostDetailPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const logoUrl =
    getEnvVar('NEXT_PUBLIC_LOGO_URL') || '/assets/aistudio/profile_transparent_2048_56f4505c.png';
  const profileSrc = resolveBrandProfileSrc(logoUrl);
  const dateLabel = formatPostDate(post.published_at || post.created_at);
  const canonicalUrl = `${siteUrl}/post/${post.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SocialMediaPosting',
    headline: post.title || truncateText(post.content, 90),
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at,
    inLanguage: 'bn-BD',
    url: canonicalUrl,
    author: {
      '@type': 'Organization',
      name: 'Funny Chobi',
      url: siteUrl,
    },
    ...(post.post_type === 'image' && post.image_url
      ? { image: getOptimizedImageUrl(post.image_url, 1200) }
      : {}),
    articleBody: post.content,
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader logoUrl={logoUrl} />

      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-5">
          <Link
            href="/"
            className={actionButtonClasses({ variant: 'ghost', size: 'sm', className: '-ml-2.5' })}
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Funny Chobi-তে ফিরে যান</span>
          </Link>
        </div>

        <article className="min-w-0 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          {/* Header */}
          <header className="flex min-w-0 items-center justify-between gap-4 border-b border-neutral-200 px-4 py-3.5 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-white sm:h-10 sm:w-10">
                <Image
                  src={profileSrc}
                  alt="Funny Chobi"
                  fill
                  placeholder={getImagePlaceholder(profileSrc)}
                  sizes="40px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-neutral-950">Funny Chobi</p>
                <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <time dateTime={post.published_at || post.created_at} className="tabular-nums">
                    {dateLabel}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{post.post_type === 'image' ? 'ছবির পোস্ট' : 'টেক্সট পোস্ট'}</span>
                </div>
              </div>
            </div>

            <span className="hidden max-w-[200px] truncate font-mono text-xs text-neutral-400 sm:inline">
              /post/{post.slug}
            </span>
          </header>

          {/* Body */}
          {post.post_type === 'image' ? (
            <div className="min-w-0">
              {post.content.trim() && (
                <div className="px-4 py-4 sm:px-6">
                  <h1 className="break-words font-sans text-base font-normal leading-relaxed text-neutral-950 whitespace-pre-line sm:text-lg">
                    {post.content}
                  </h1>
                </div>
              )}

              {post.image_url && (
                <div className="border-y border-neutral-100 bg-neutral-50">
                  <Image
                    src={getOptimizedImageUrl(post.image_url, 1400)}
                    alt={post.content.slice(0, 120) || 'Funny Chobi মজার ছবির পোস্ট'}
                    width={1400}
                    height={1050}
                    priority
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="mx-auto h-auto max-h-[75vh] w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="min-w-0 px-4 py-6 sm:px-6 sm:py-8">
              {post.title && (
                <h1 className="mb-3 break-words font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                  {post.title}
                </h1>
              )}
              <div className="break-words text-[16px] leading-[1.7] text-neutral-900 whitespace-pre-line sm:text-[17px]">
                {post.content}
              </div>
            </div>
          )}

          {/* Share & Utility Section */}
          <section
            aria-label="সেভ এবং শেয়ার অপশন"
            className="border-t border-neutral-200 bg-neutral-50/70 px-4 py-4 sm:px-6 sm:py-5"
          >
            <h2 className="mb-3 font-display text-sm font-bold text-neutral-950">
              সেভ ও শেয়ার করুন
            </h2>
            <PostShareControls post={post} siteUrl={siteUrl} variant="detail" />
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
