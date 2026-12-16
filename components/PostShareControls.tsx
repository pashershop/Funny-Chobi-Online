'use client';

import { useState, useSyncExternalStore } from 'react';
import { Check, Copy, Download, ExternalLink, Link2, Share2 } from 'lucide-react';
import type { Post } from '@/types/post';
import { copyTextSafely } from '@/lib/clipboard';
import { actionButtonClasses } from '@/components/ui/ActionButton';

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

  const textPayload = post.title ? `${post.title}\n\n${post.content}` : post.content;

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
        try {
          const fallbackAnchor = document.createElement('a');
          fallbackAnchor.href = downloadEndpoint;
          fallbackAnchor.download = `funny-chobi-${post.slug}.jpg`;
          document.body.appendChild(fallbackAnchor);
          fallbackAnchor.click();
          fallbackAnchor.remove();
        } catch {
          setDownloadError('ছবি ডাউনলোড করা যায়নি।');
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
      <div className="min-w-0 space-y-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {post.post_type === 'image' && (
            <button
              type="button"
              onClick={handleDownloadImage}
              disabled={downloading}
              className={actionButtonClasses({ variant: 'primary', size: 'sm' })}
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{downloading ? 'সেভ হচ্ছে…' : 'ডাউনলোড'}</span>
            </button>
          )}

          {post.content.trim() && (
            <button
              type="button"
              onClick={handleCopyText}
              className={actionButtonClasses({
                variant: post.post_type === 'text' ? 'primary' : 'secondary',
                size: 'sm',
              })}
            >
              {copiedText ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>কপি হয়েছে</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{post.post_type === 'image' ? 'ক্যাপশন কপি' : 'লেখা কপি'}</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyLink}
            className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>লিঙ্ক কপি হয়েছে</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>লিঙ্ক কপি</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
          >
            <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>শেয়ার</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
          >
            <span>WhatsApp</span>
            <ExternalLink className="h-3 w-3 shrink-0 text-neutral-500" aria-hidden="true" />
          </a>

          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
          >
            <span>Facebook</span>
            <ExternalLink className="h-3 w-3 shrink-0 text-neutral-500" aria-hidden="true" />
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
    <div className="min-w-0 border-t border-neutral-100">
      <div className="flex min-w-0 flex-wrap items-center gap-2 px-4 py-2.5 sm:px-5">
        {post.post_type === 'image' ? (
          <button
            type="button"
            onClick={handleDownloadImage}
            disabled={downloading}
            className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{downloading ? 'সেভ হচ্ছে…' : 'ডাউনলোড'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleCopyText}
            className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
          >
            {copiedText ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>কপি হয়েছে</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>লেখা কপি</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={handleCopyLink}
          className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
        >
          {copiedLink ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>কপি হয়েছে</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>লিঙ্ক কপি</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleNativeShare}
          aria-expanded={shareOpen}
          className={actionButtonClasses({ variant: 'secondary', size: 'sm' })}
        >
          <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>শেয়ার</span>
        </button>
      </div>

      {shareOpen && (
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-neutral-100 bg-neutral-50/80 px-4 py-2.5 text-xs sm:px-5">
          <span className="font-medium text-neutral-600">পোস্টটি শেয়ার করুন:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={actionButtonClasses({ variant: 'secondary', size: 'xs' })}
            >
              WhatsApp
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={actionButtonClasses({ variant: 'secondary', size: 'xs' })}
            >
              Facebook
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className={actionButtonClasses({ variant: 'secondary', size: 'xs' })}
            >
              {copiedLink ? 'কপি হয়েছে' : 'লিঙ্ক কপি'}
            </button>
          </div>
        </div>
      )}

      {downloadError && (
        <p className="border-t border-neutral-100 px-4 py-2 text-xs text-red-700 sm:px-5" role="alert">
          {downloadError}
        </p>
      )}
    </div>
  );
}
