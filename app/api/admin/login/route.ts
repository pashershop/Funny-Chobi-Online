import { NextRequest, NextResponse } from 'next/server';
import {
  attachSessionCookie,
  createSessionToken,
  getAdminAuthState,
  getClientIp,
  verifyAdminCredentials,
  verifyCsrfProtection,
} from '@/lib/auth';
import { checkRateLimit } from '@/lib/db';

export async function POST(req: NextRequest) {
  if (!verifyCsrfProtection(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`login:${ip}`, 10, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many login attempts. Try again in ${limit.retryAfterSec}s.` },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } }
    );
  }

  const state = await getAdminAuthState();
  if (state.needsInitialSetup) {
    return NextResponse.json(
      { error: 'Initial owner setup is required before signing in.' },
      { status: 409 }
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

  if (!username.trim() || !password) {
    return NextResponse.json({ error: 'Username and password are required.' }, { status: 400 });
  }

  const check = await verifyAdminCredentials(username, password);
  if (!check.valid) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
  }

  const token = await createSessionToken(check.canonicalUsername);
  const res = NextResponse.json({ ok: true, username: check.canonicalUsername });
  attachSessionCookie(res, token, req);
  return res;
}
