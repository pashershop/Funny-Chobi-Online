import { NextRequest, NextResponse } from 'next/server';
import {
  attachSessionCookie,
  claimInitialAdminCredentials,
  createSessionToken,
  getClientIp,
  verifyCsrfProtection,
} from '@/lib/auth';
import { checkRateLimit } from '@/lib/db';

export async function POST(req: NextRequest) {
  if (!verifyCsrfProtection(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`setup:${ip}`, 5, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many setup attempts. Try again in ${limit.retryAfterSec}s.` },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } }
    );
  }

  let body: { username?: unknown; password?: unknown };
  try {
    body = (await req.json()) as { username?: unknown; password?: unknown };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const username = typeof body.username === 'string' ? body.username : '';
  const password = typeof body.password === 'string' ? body.password : '';

  const claimed = await claimInitialAdminCredentials(username, password);
  if (!claimed.ok) {
    return NextResponse.json({ error: claimed.error || 'Setup failed.' }, { status: 400 });
  }

  const canonicalUser = username.trim().toLowerCase();
  const token = await createSessionToken(canonicalUser);
  const res = NextResponse.json({ ok: true, username: canonicalUser });
  attachSessionCookie(res, token, req);
  return res;
}
