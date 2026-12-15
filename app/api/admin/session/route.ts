import { NextResponse } from 'next/server';
import { getAdminAuthState, getAdminSession } from '@/lib/auth';
import { getCloudinaryConfig } from '@/lib/cloudinary';
import { getD1 } from '@/lib/db';

export async function GET() {
  const [session, authState] = await Promise.all([getAdminSession(), getAdminAuthState()]);
  return NextResponse.json({
    authenticated: Boolean(session),
    username: session?.username || null,
    needsInitialSetup: authState.needsInitialSetup,
    storageMode: getCloudinaryConfig() ? 'cloudinary' : 'local',
    databaseMode: getD1() ? 'd1' : 'local',
  });
}
