import type { CloudflareContext, CloudflareEnv } from '@/types/cloudflare';

const CLOUDFLARE_CONTEXT_SYMBOL = Symbol.for('__cloudflare-context__');

export function getCloudflareEnv(): CloudflareEnv {
  const globalObj = globalThis as Record<symbol, unknown>;
  const cfContext = globalObj[CLOUDFLARE_CONTEXT_SYMBOL] as CloudflareContext | undefined;
  if (cfContext?.env) {
    return cfContext.env;
  }
  return {};
}

export function getEnvVar(name: keyof CloudflareEnv): string | undefined {
  const cfEnv = getCloudflareEnv();
  const cfVal = cfEnv[name];
  if (typeof cfVal === 'string' && cfVal.length > 0) {
    return cfVal;
  }
  if (typeof process !== 'undefined' && process.env) {
    const procVal = process.env[name as string];
    if (typeof procVal === 'string' && procVal.length > 0) {
      return procVal;
    }
  }
  return undefined;
}

export function getSiteUrl(fallbackOrigin?: string): string {
  const raw =
    getEnvVar('NEXT_PUBLIC_SITE_URL') ||
    getEnvVar('APP_URL') ||
    fallbackOrigin ||
    'https://funnychobi.top';

  const trimmed = raw.trim().replace(/\/+$/, '');
  const withScheme =
    /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withScheme);
    return parsed.origin;
  } catch {
    return 'https://funnychobi.top';
  }
}
