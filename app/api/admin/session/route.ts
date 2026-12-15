import { NextResponse } from 'next/server';
import { getAdminAuthState, getAdminSession } from '@/lib/auth';
import { getCloudinaryConfig } from '@/lib/cloudinary';
import { getCloudflareEnv } from '@/lib/cloudflare';

export async function GET() {
  const [session, authState] = await Promise.all([getAdminSession(), getAdminAuthState()]);
  const cfEnv = getCloudflareEnv();
  return NextResponse.json({
    authenticated: Boolean(session),
    username: session?.username || null,
    needsInitialSetup: authState.needsInitialSetup,
    storageMode: getCloudinaryConfig() ? 'cloudinary' : 'local',
    databaseMode: cfEnv.DB ? 'd1' : 'local',
  });
}
