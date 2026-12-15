import { NextRequest, NextResponse } from 'next/server';
import { requireAdminApiAuth } from '@/lib/auth';
import { deleteImageAsset } from '@/lib/cloudinary';
import { deletePost, getPostByIdAdmin, updatePost } from '@/lib/db';
import { isSafeHttpOrRelativeUrl } from '@/lib/slug';
import type { PostStatus, PostType } from '@/types/post';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApiAuth(req);
  if (!auth.authorized) return auth.response!;

  const { id } = await context.params;
  const existing = await getPostByIdAdmin(id);
  if (!existing) {
    return NextResponse.json({ error: 'Post not found.' }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const nextType: PostType =
    body.post_type === 'image' || body.post_type === 'text'
      ? body.post_type
      : existing.post_type;

  const nextStatus: PostStatus =
    body.status === 'published' || body.status === 'draft' ? body.status : existing.status;

  const content = typeof body.content === 'string' ? body.content.trim() : existing.content;
  if (nextType === 'text' && content.length === 0) {
    return NextResponse.json({ error: 'Text post content cannot be empty.' }, { status: 400 });
  }
  if (content.length > 10_000) {
    return NextResponse.json({ error: 'Content exceeds maximum length.' }, { status: 400 });
  }

  const title =
    body.title === undefined
      ? existing.title
      : typeof body.title === 'string'
        ? body.title.trim() || null
        : null;

  if (title && title.length > 200) {
    return NextResponse.json({ error: 'Title cannot exceed 200 characters.' }, { status: 400 });
  }

  const nextImageUrl =
    nextType === 'image'
      ? body.image_url !== undefined
        ? typeof body.image_url === 'string'
          ? body.image_url.trim()
          : null
        : existing.image_url
      : null;

  if (nextType === 'image' && (!nextImageUrl || !isSafeHttpOrRelativeUrl(nextImageUrl))) {
    return NextResponse.json({ error: 'Image post requires a valid image URL.' }, { status: 400 });
  }

  const nextImagePublicId =
    nextType === 'image'
      ? body.image_public_id !== undefined
        ? typeof body.image_public_id === 'string'
          ? body.image_public_id.trim() || null
          : null
        : existing.image_public_id
      : null;

  const slug = typeof body.slug === 'string' ? body.slug.trim() : undefined;

  const updated = await updatePost(id, {
    post_type: nextType,
    title,
    content,
    slug,
    image_url: nextImageUrl,
    image_public_id: nextImagePublicId,
    status: nextStatus,
  });

  if (!updated) {
    return NextResponse.json({ error: 'Failed to update post.' }, { status: 500 });
  }

  // Delete old Cloudinary/local image if replaced or post switched to text
  if (
    existing.image_public_id &&
    existing.image_public_id !== updated.image_public_id
  ) {
    await deleteImageAsset(existing.image_public_id);
  }

  return NextResponse.json({ post: updated });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApiAuth(req);
  if (!auth.authorized) return auth.response!;

  const { id } = await context.params;
  const deleted = await deletePost(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Post not found.' }, { status: 404 });
  }

  if (deleted.image_public_id) {
    await deleteImageAsset(deleted.image_public_id);
  }

  return NextResponse.json({ ok: true, id });
}
