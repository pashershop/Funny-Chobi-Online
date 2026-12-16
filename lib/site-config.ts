import { getEnvVar, getSiteUrl } from '@/lib/cloudflare';

export interface SiteContactConfig {
  brandName: string;
  tagline: string;
  contactEmail: string;
  facebookUrl: string;
  instagramUrl: string;
  websiteUrl: string;
  logoUrl: string;
  coverUrl: string;
  privacyPolicyLastUpdated: string;
  termsLastUpdated: string;
}

/**
 * Central configuration defaults for Funny Chobi public contact & brand metadata.
 * Update these placeholder values directly or override via Cloudflare / Next.js environment variables:
 * - NEXT_PUBLIC_CONTACT_EMAIL
 * - NEXT_PUBLIC_FACEBOOK_URL
 * - NEXT_PUBLIC_INSTAGRAM_URL
 * - NEXT_PUBLIC_SITE_URL
 * - NEXT_PUBLIC_LOGO_URL
 * - NEXT_PUBLIC_COVER_URL
 */
export const DEFAULT_SITE_CONFIG = {
  brandName: 'Funny Chobi',
  tagline: 'Dry humor, absurd everyday frames, and oddly relatable monochrome moments.',
  contactEmail: 'contact@funnychobi.top',
  facebookUrl: 'https://www.facebook.com/funnychobi',
  instagramUrl: 'https://www.instagram.com/funnychobi',
  websiteUrl: 'https://funnychobi.top',
  logoUrl: '/assets/aistudio/profile_transparent_2048_56f4505c.png',
  coverUrl: '/images/cover-funny-chobi.jpg',
  privacyPolicyLastUpdated: 'December 15, 2026',
  termsLastUpdated: 'December 15, 2026',
} as const;

function normalizeHttpUrl(raw: string, fallback: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString().replace(/\/+$/, '');
    }
  } catch {
    // Fall back to safe default URL
  }
  return fallback;
}

export function getSiteConfig(): SiteContactConfig {
  const envEmail = getEnvVar('NEXT_PUBLIC_CONTACT_EMAIL')?.trim();
  const envFacebook = getEnvVar('NEXT_PUBLIC_FACEBOOK_URL')?.trim();
  const envInstagram = getEnvVar('NEXT_PUBLIC_INSTAGRAM_URL')?.trim();
  const resolvedSiteUrl = getSiteUrl(DEFAULT_SITE_CONFIG.websiteUrl);

  return {
    brandName: DEFAULT_SITE_CONFIG.brandName,
    tagline: DEFAULT_SITE_CONFIG.tagline,
    contactEmail: envEmail || DEFAULT_SITE_CONFIG.contactEmail,
    facebookUrl: envFacebook
      ? normalizeHttpUrl(envFacebook, DEFAULT_SITE_CONFIG.facebookUrl)
      : DEFAULT_SITE_CONFIG.facebookUrl,
    instagramUrl: envInstagram
      ? normalizeHttpUrl(envInstagram, DEFAULT_SITE_CONFIG.instagramUrl)
      : DEFAULT_SITE_CONFIG.instagramUrl,
    websiteUrl:
      resolvedSiteUrl && resolvedSiteUrl !== 'http://localhost:3000'
        ? resolvedSiteUrl
        : DEFAULT_SITE_CONFIG.websiteUrl,
    logoUrl: getEnvVar('NEXT_PUBLIC_LOGO_URL') || DEFAULT_SITE_CONFIG.logoUrl,
    coverUrl: getEnvVar('NEXT_PUBLIC_COVER_URL') || DEFAULT_SITE_CONFIG.coverUrl,
    privacyPolicyLastUpdated: DEFAULT_SITE_CONFIG.privacyPolicyLastUpdated,
    termsLastUpdated: DEFAULT_SITE_CONFIG.termsLastUpdated,
  };
}
