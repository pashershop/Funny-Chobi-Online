import type { StaticImageData } from 'next/image';
import brandCoverImage from '@/src/assets/brand/cover.webp';
import brandProfileImage from '@/src/assets/brand/profile.webp';

export const BRAND_COVER_IMAGE: StaticImageData = brandCoverImage;
export const BRAND_PROFILE_IMAGE: StaticImageData = brandProfileImage;

const BUILTIN_PROFILE_PATHS = new Set([
  '',
  '/assets/aistudio/profile_transparent_2048_56f4505c.png',
  '/images/logo-funny-chobi.jpg',
  '/images/profile-funny-chobi.webp',
]);

const BUILTIN_COVER_PATHS = new Set([
  '',
  '/images/cover-funny-chobi.jpg',
  '/images/cover-funny-chobi.webp',
]);

export function resolveBrandProfileSrc(overrideUrl?: string | null): StaticImageData | string {
  const trimmed = overrideUrl?.trim() ?? '';
  if (BUILTIN_PROFILE_PATHS.has(trimmed)) {
    return BRAND_PROFILE_IMAGE;
  }
  return trimmed;
}

export function resolveBrandCoverSrc(overrideUrl?: string | null): StaticImageData | string {
  const trimmed = overrideUrl?.trim() ?? '';
  if (BUILTIN_COVER_PATHS.has(trimmed)) {
    return BRAND_COVER_IMAGE;
  }
  return trimmed;
}

export function getImagePlaceholder(src: StaticImageData | string): 'blur' | 'empty' {
  if (typeof src === 'object' && src.blurDataURL) {
    return 'blur';
  }
  return 'empty';
}
