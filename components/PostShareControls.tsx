'use client';

import { useState, useSyncExternalStore } from 'react';
import { Check, Copy, Download, ExternalLink, Link2, Share2 } from 'lucide-react';
import type { Post } from '@/types/post';
import { copyTextSafely } from '@/lib/clipboard';

interface PostShareControlsProps {
  post: Post;
  siteUrl: string;
  variant?: 'card' | 'detail';
}

const emptySubscribe = () => () => {};

export default function PostShareControls({
  post,
  siteUrl,
  variant = 'card',
}: PostShareControlsProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const origin = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => siteUrl
  );

  const postPath = `/post/${post.slug}`;
  const fullUrl = `${origin}${postPath}`;

  const textPayload = post.title
    ? `${post.title}\n\n${post.content}`
    : post.content;

  const shareText = post.title
    ? `${post.title} — Funny Chobi`
    : post.content.slice(0, 120);

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `${shareText}\n${fullUrl}`
  )}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    fullUrl
  )}`;

  const handleCopyLink = async () => {
    const ok = await copyTextSafely(fullUrl);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleCopyText = async () => {
    const ok = await copyTextSafely(textPayload);
    if (ok) {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    }
  };

  const handleDownloadImage = async () => {
    if (post.post_type !== 'image' || !post.image_url) return;
    setDownloading(true);
    setDownloadError(null);

    const downloadEndpoint = `/api/download?slug=${encodeURIComponent(post.slug)}`;

    try {
      const response = await fetch(downloadEndpoint);
      if (!response.ok) {
        throw new Error('Download failed');
      }
      const blob = await response.blob();
      const contentType = blob.type || 'image/jpeg';
      const ext = contentType.includes('png')
        ? 'png'
        : contentType.includes('webp')
          ? 'webp'
          : contentType.includes('gif')
            ? 'gif'
            : 'jpg';

      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = `funny-chobi-${post.slug}.${ext}`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    } catch {
      // Fallback: trigger direct attachment download endpoint
      try {
        const fallbackAnchor = document.createElement('a');
        fallbackAnchor.href = downloadEndpoint;
        fallbackAnchor.download = `funny-chobi-${post.slug}.jpg`;
        document.body.appendChild(fallbackAnchor);
        fallbackAnchor.click();
        fallbackAnchor.remove();
      } catch {
        setDownloadError('Could not download image.');
      }
    } finally {
      setDownloading(false);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: post.title || 'Funny Chobi',
          text: shareText,
          url: fullUrl,
        });
        return;
      } catch {
        // Fall through to browser-compatible fallback menu
      }
    }
    setShareOpen((prev) => !prev);
  };

  if (variant === 'detail') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          {post.post_type === 'image' && (
            <button
              type="button"
              onClick={handleDownloadImage}
              disabled={downloading}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-neutral-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{downloading ? 'Downloading…' : 'Download Image'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-100"
          >
            {copiedText ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Text Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{post.post_type === 'image' ? 'Copy Caption' : 'Copy Text'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-100"
          >
            {copiedLink ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>URL Copied</span>
              </>
            ) : (
              <>
                <Link2 className="h-4 w-4" aria-hidden="true" />
                <span>Copy Post URL</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-100"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>Share</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-neutral-50"
          >
            <span>WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
          </a>

          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-neutral-50"
          >
            <span>Facebook</span>
            <ExternalLink className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
          </a>
        </div>

        {downloadError && (
          <p className="text-xs text-red-700" role="alert">
            {downloadError}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="border-t border-neutral-200">
      <div className="grid grid-cols-3 divide-x divide-neutral-200">
        {post.post_type === 'image' ? (
          <button
            type="button"
            onClick={handleDownloadImage}
            disabled={downloading}
            className="flex min-h-[44px] items-center justify-center gap-2 px-2 py-2.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 disabled:opacity-60 sm:text-sm"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {downloading ? 'Saving…' : 'Download Image'}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleCopyText}
            className="flex min-h-[44px] items-center justify-center gap-2 px-2 py-2.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 sm:text-sm"
          >
            {copiedText ? (
              <>
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">Copy Text</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={handleCopyLink}
          className="flex min-h-[44px] items-center justify-center gap-2 px-2 py-2.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 sm:text-sm"
        >
          {copiedLink ? (
            <>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Link Copied</span>
            </>
          ) : (
            <>
              <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Copy Link</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleNativeShare}
          aria-expanded={shareOpen}
          className="flex min-h-[44px] items-center justify-center gap-2 px-2 py-2.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 sm:text-sm"
        >
          <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">Share</span>
        </button>
      </div>

      {shareOpen && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 bg-neutral-50 px-4 py-2.5 text-xs">
          <span className="font-medium text-neutral-600">Share this post:</span>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center rounded-md border border-neutral-300 bg-white px-3 font-semibold text-neutral-900 hover:bg-neutral-100"
            >
              WhatsApp
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center rounded-md border border-neutral-300 bg-white px-3 font-semibold text-neutral-900 hover:bg-neutral-100"
            >
              Facebook
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[36px] items-center rounded-md border border-neutral-300 bg-white px-3 font-semibold text-neutral-900 hover:bg-neutral-100"
            >
              {copiedLink ? 'Copied' : 'Copy URL'}
            </button>
          </div>
        </div>
      )}

      {downloadError && (
        <p className="border-t border-neutral-200 px-4 py-2 text-xs text-red-700" role="alert">
          {downloadError}
        </p>
      )}
    </div>
  );
}
