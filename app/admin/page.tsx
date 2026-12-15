import AdminAuthView from '@/components/admin/AdminAuthView';
import AdminDashboardClient from '@/components/admin/AdminDashboardClient';
import { getAdminAuthState, getAdminSession } from '@/lib/auth';
import { getCloudflareEnv } from '@/lib/cloudflare';
import { getCloudinaryConfig } from '@/lib/cloudinary';
import { getAllPostsAdmin, getDashboardStats } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const [session, authState] = await Promise.all([
    getAdminSession(),
    getAdminAuthState(),
  ]);

  if (!session) {
    return (
      <AdminAuthView
        needsInitialSetup={authState.needsInitialSetup}
        defaultUsername={authState.configuredUsername}
      />
    );
  }

  const [posts, stats] = await Promise.all([
    getAllPostsAdmin(),
    getDashboardStats(),
  ]);

  const cfEnv = getCloudflareEnv();
  const storageMode = getCloudinaryConfig() ? 'cloudinary' : 'local';
  const databaseMode = cfEnv.DB ? 'd1' : 'local';

  return (
    <AdminDashboardClient
      username={session.username}
      initialPosts={posts}
      initialStats={stats}
      storageMode={storageMode}
      databaseMode={databaseMode}
    />
  );
}
