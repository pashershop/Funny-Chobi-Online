import { NextRequest, NextResponse } from 'next/server';
import { getPublishedPosts } from '@/lib/db';
import type { PostType } from '@/types/post';

export async function GET(req: NextRequest) {
  const typeParam = req.nextUrl.searchParams.get('type');
  const postType: PostType | undefined =
    typeParam === 'image' || typeParam === 'text' ? typeParam : undefined;

  const posts = await getPublishedPosts(postType);
  return NextResponse.json({ posts });
}
