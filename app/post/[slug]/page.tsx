import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PostShareControls from '@/components/PostShareControls';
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
      title: 'Post Not Found',
      description: 'This Funny Chobi post could not be found.',
    };
  }

  const rawHeadline =
    post.title || truncateText(post.content, 54) || 'Funny Chobi Post';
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
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Funny Chobi</span>
          </Link>
        </div>

        <article className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
          {/* Header */}
          <header className="flex items-center justify-between gap-4 border-b border-neutral-200 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-white">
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
              <div>
                <p className="text-sm font-semibold text-neutral-950">Funny Chobi</p>
                <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <time dateTime={post.published_at || post.created_at} className="tabular-nums">
                    {dateLabel}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{post.post_type === 'image' ? 'Photo Post' : 'Text Post'}</span>
                </div>
              </div>
            </div>

            <span className="hidden font-mono text-xs text-neutral-400 sm:inline">
              /post/{post.slug}
            </span>
          </header>

          {/* Body */}
          {post.post_type === 'image' ? (
            <div>
              {post.content.trim() && (
                <div className="px-5 py-4 sm:px-6">
                  <h1 className="font-sans text-lg font-normal leading-relaxed text-neutral-950 whitespace-pre-line">
                    {post.content}
                  </h1>
                </div>
              )}

              {post.image_url && (
                <div className="relative aspect-[4/3] w-full border-y border-neutral-200 bg-neutral-100">
                  <Image
                    src={getOptimizedImageUrl(post.image_url, 1400)}
                    alt={post.content.slice(0, 120) || 'Funny Chobi photo post'}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-contain bg-neutral-50"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="px-5 py-6 sm:px-6 sm:py-8">
              {post.title && (
                <h1 className="mb-3 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                  {post.title}
                </h1>
              )}
              <div className="text-[17px] leading-[1.7] text-neutral-900 whitespace-pre-line">
                {post.content}
              </div>
            </div>
          )}

          {/* Share & Utility Section */}
          <section
            aria-label="Share and Save Controls"
            className="border-t border-neutral-200 bg-neutral-50/70 px-5 py-5 sm:px-6"
          >
            <h2 className="mb-3 font-display text-sm font-bold text-neutral-950">
              Save &amp; Share
            </h2>
            <PostShareControls post={post} siteUrl={siteUrl} variant="detail" />
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
