import { NextRequest, NextResponse } from 'next/server';
import { requireAdminApiAuth } from '@/lib/auth';
import { createPost, getAllPostsAdmin, getDashboardStats } from '@/lib/db';
import { isSafeHttpOrRelativeUrl } from '@/lib/slug';
import type { PostStatus, PostType } from '@/types/post';

export async function GET(req: NextRequest) {
  const auth = await requireAdminApiAuth(req);
  if (!auth.authorized) return auth.response!;

  const search = req.nextUrl.searchParams.get('search') || '';
  const typeParam = req.nextUrl.searchParams.get('type') || 'all';
  const statusParam = req.nextUrl.searchParams.get('status') || 'all';

  const postType: PostType | 'all' =
    typeParam === 'image' || typeParam === 'text' ? typeParam : 'all';
  const status: PostStatus | 'all' =
    statusParam === 'published' || statusParam === 'draft' ? statusParam : 'all';

  const [posts, stats] = await Promise.all([
    getAllPostsAdmin({ search, postType, status }),
    getDashboardStats(),
  ]);

  return NextResponse.json({ posts, stats });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApiAuth(req);
  if (!auth.authorized) return auth.response!;

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const postType = body.post_type === 'image' ? 'image' : body.post_type === 'text' ? 'text' : null;
  if (!postType) {
    return NextResponse.json({ error: 'Invalid post_type. Must be image or text.' }, { status: 400 });
  }

  const status: PostStatus = body.status === 'published' ? 'published' : 'draft';
  const content = typeof body.content === 'string' ? body.content.trim() : '';
  const title = typeof body.title === 'string' ? body.title.trim() : null;
  const slug = typeof body.slug === 'string' ? body.slug.trim() : undefined;
  const imageUrl = typeof body.image_url === 'string' ? body.image_url.trim() : null;
  const imagePublicId =
    typeof body.image_public_id === 'string' ? body.image_public_id.trim() : null;

  if (postType === 'text' && content.length === 0) {
    return NextResponse.json({ error: 'Text post content is required.' }, { status: 400 });
  }
  if (content.length > 10_000) {
    return NextResponse.json({ error: 'Content exceeds maximum length.' }, { status: 400 });
  }
  if (title && title.length > 200) {
    return NextResponse.json({ error: 'Title cannot exceed 200 characters.' }, { status: 400 });
  }
  if (postType === 'image') {
    if (!imageUrl || !isSafeHttpOrRelativeUrl(imageUrl)) {
      return NextResponse.json(
        { error: 'Image posts require a valid uploaded image URL.' },
        { status: 400 }
      );
    }
  }

  const created = await createPost({
    post_type: postType,
    title,
    content: content || ' ',
    slug,
    image_url: imageUrl,
    image_public_id: imagePublicId,
    status,
  });

  return NextResponse.json({ post: created }, { status: 201 });
}
