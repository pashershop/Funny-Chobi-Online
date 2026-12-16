import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PRIMARY_DOMAIN = 'funnychobi.top';
const SECONDARY_DOMAIN = 'www.funnychobi.top';

export function middleware(request: NextRequest) {
  const forwardedHost = request.headers.get('x-forwarded-host');
  const rawHost = forwardedHost || request.headers.get('host') || request.nextUrl.hostname || '';
  const hostname = rawHost.split(',')[0].trim().toLowerCase().replace(/:\d+$/, '');

  if (hostname === SECONDARY_DOMAIN) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.protocol = 'https:';
    redirectUrl.hostname = PRIMARY_DOMAIN;
    redirectUrl.port = '';
    return NextResponse.redirect(redirectUrl, { status: 301 });
  }

  return NextResponse.next();
}
