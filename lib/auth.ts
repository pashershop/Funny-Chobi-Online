import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import type { AdminSession } from '@/types/post';
import { getEnvVar } from '@/lib/cloudflare';
import { getAdminConfigValue, setAdminConfigValue } from '@/lib/db';

export const ADMIN_COOKIE_NAME = 'fc_admin_session';
const SESSION_DURATION_SEC = 60 * 60 * 24 * 7; // 7 days
const PBKDF2_ITERATIONS = 100_000;
const EPHEMERAL_SECRET_KEY = Symbol.for('funny-chobi-ephemeral-session-secret');

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToBytes(hex: string): Uint8Array {
  if (hex.length % 2 !== 0) return new Uint8Array();
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

function getSessionSecret(): string {
  const envSecret = getEnvVar('SESSION_SECRET');
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }

  const g = globalThis as Record<symbol, string | undefined>;
  if (!g[EPHEMERAL_SECRET_KEY]) {
    const random = new Uint8Array(32);
    globalThis.crypto.getRandomValues(random);
    g[EPHEMERAL_SECRET_KEY] = bytesToHex(random);
  }
  return g[EPHEMERAL_SECRET_KEY]!;
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

async function signHmac(payload: string): Promise<string> {
  const key = await globalThis.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(getSessionSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await globalThis.crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return bytesToHex(new Uint8Array(sig));
}

export async function hashPassword(password: string): Promise<string> {
  const salt = new Uint8Array(16);
  globalThis.crypto.getRandomValues(salt);

  const keyMaterial = await globalThis.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const bits = await globalThis.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );

  return `pbkdf2_sha256$${PBKDF2_ITERATIONS}$${bytesToHex(salt)}$${bytesToHex(new Uint8Array(bits))}`;
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const parts = storedHash.split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2_sha256') {
    return false;
  }

  const iterations = Number(parts[1]);
  const salt = hexToBytes(parts[2]);
  const expectedHex = parts[3];

  if (!Number.isFinite(iterations) || iterations < 10_000 || salt.length < 8) {
    return false;
  }

  const keyMaterial = await globalThis.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const bits = await globalThis.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: salt as BufferSource,
      iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );

  const actualHex = bytesToHex(new Uint8Array(bits));
  return timingSafeEqualString(actualHex, expectedHex);
}

export async function getAdminAuthState(): Promise<{
  needsInitialSetup: boolean;
  configuredUsername: string;
}> {
  const envPasswordHash = getEnvVar('ADMIN_PASSWORD_HASH');
  const envPassword = getEnvVar('ADMIN_PASSWORD');
  const envUsername = getEnvVar('ADMIN_USERNAME');

  if (envPasswordHash || envPassword) {
    return {
      needsInitialSetup: false,
      configuredUsername: envUsername || 'admin@funnychobi.com',
    };
  }

  const claimedHash = await getAdminConfigValue('admin_password_hash');
  const claimedUsername = await getAdminConfigValue('admin_username');

  return {
    needsInitialSetup: !claimedHash,
    configuredUsername: claimedUsername || envUsername || 'admin@funnychobi.com',
  };
}

export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<{ valid: boolean; canonicalUsername: string }> {
  const envUsername = getEnvVar('ADMIN_USERNAME');
  const envPasswordHash = getEnvVar('ADMIN_PASSWORD_HASH');
  const envPassword = getEnvVar('ADMIN_PASSWORD');

  const trimmedUser = username.trim().toLowerCase();

  // Configured env secrets always override any claimed fallback hash
  if (envPasswordHash) {
    const targetUser = (envUsername || 'admin@funnychobi.com').trim().toLowerCase();
    const userOk = timingSafeEqualString(trimmedUser, targetUser);
    const passOk = await verifyPassword(password, envPasswordHash);
    return { valid: userOk && passOk, canonicalUsername: targetUser };
  }

  if (envPassword) {
    const targetUser = (envUsername || 'admin@funnychobi.com').trim().toLowerCase();
    const userOk = timingSafeEqualString(trimmedUser, targetUser);
    const passOk = timingSafeEqualString(password, envPassword);
    return { valid: userOk && passOk, canonicalUsername: targetUser };
  }

  const claimedHash = await getAdminConfigValue('admin_password_hash');
  const claimedUser = (await getAdminConfigValue('admin_username')) || 'admin@funnychobi.com';
  if (!claimedHash) {
    return { valid: false, canonicalUsername: claimedUser };
  }

  const userOk = timingSafeEqualString(trimmedUser, claimedUser.trim().toLowerCase());
  const passOk = await verifyPassword(password, claimedHash);
  return { valid: userOk && passOk, canonicalUsername: claimedUser };
}

export async function claimInitialAdminCredentials(
  username: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const state = await getAdminAuthState();
  if (!state.needsInitialSetup) {
    return { ok: false, error: 'Owner account is already configured.' };
  }

  const cleanUser = username.trim().toLowerCase();
  if (cleanUser.length < 3 || cleanUser.length > 120) {
    return { ok: false, error: 'Username or email must be between 3 and 120 characters.' };
  }
  if (password.length < 8 || password.length > 128) {
    return { ok: false, error: 'Password must be between 8 and 128 characters.' };
  }

  const hash = await hashPassword(password);
  await setAdminConfigValue('admin_username', cleanUser);
  await setAdminConfigValue('admin_password_hash', hash);
  return { ok: true };
}

export async function createSessionToken(username: string): Promise<string> {
  const session: AdminSession = {
    username,
    exp: Math.floor(Date.now() / 1000) + SESSION_DURATION_SEC,
  };
  const payload = toBase64Url(JSON.stringify(session));
  const signature = await signHmac(payload);
  return `${payload}.${signature}`;
}

export async function verifySessionToken(token: string | undefined | null): Promise<AdminSession | null> {
  if (!token || !token.includes('.')) return null;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;

  const expectedSig = await signHmac(payload);
  if (!timingSafeEqualString(signature, expectedSig)) return null;

  try {
    const parsed = JSON.parse(fromBase64Url(payload)) as AdminSession;
    if (!parsed.username || typeof parsed.exp !== 'number') return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function isHttpsRequest(req: NextRequest): boolean {
  const proto = req.headers.get('x-forwarded-proto');
  if (proto) return proto.split(',')[0].trim() === 'https';
  return req.nextUrl.protocol === 'https:';
}

export function attachSessionCookie(
  res: NextResponse,
  token: string,
  req: NextRequest
): void {
  const https = isHttpsRequest(req);
  const parts = [
    `${ADMIN_COOKIE_NAME}=${token}`,
    'HttpOnly',
    'Path=/',
    `Max-Age=${SESSION_DURATION_SEC}`,
    https ? 'SameSite=None' : 'SameSite=Lax',
  ];
  if (https) {
    parts.push('Secure', 'Partitioned');
  }
  res.headers.append('Set-Cookie', parts.join('; '));
}

export function clearSessionCookie(res: NextResponse, req: NextRequest): void {
  const https = isHttpsRequest(req);
  const parts = [
    `${ADMIN_COOKIE_NAME}=`,
    'HttpOnly',
    'Path=/',
    'Max-Age=0',
    https ? 'SameSite=None' : 'SameSite=Lax',
  ];
  if (https) {
    parts.push('Secure', 'Partitioned');
  }
  res.headers.append('Set-Cookie', parts.join('; '));
}

export function verifyCsrfProtection(req: NextRequest): boolean {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return true;
  }

  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost === host) return true;
    } catch {
      return false;
    }
  }

  return req.headers.get('x-requested-with') === 'XMLHttpRequest';
}

export function getClientIp(req: NextRequest): string {
  return (
    req.headers.get('cf-connecting-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'local'
  );
}

export async function requireAdminApiAuth(req: NextRequest): Promise<{
  authorized: boolean;
  session: AdminSession | null;
  response?: NextResponse;
}> {
  if (!verifyCsrfProtection(req)) {
    return {
      authorized: false,
      session: null,
      response: NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 }),
    };
  }

  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  if (!session) {
    return {
      authorized: false,
      session: null,
      response: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }),
    };
  }

  return { authorized: true, session };
}
