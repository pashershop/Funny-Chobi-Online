import { NextRequest, NextResponse } from 'next/server';
import { getPublishedPostBySlug } from '@/lib/db';
import { isValidSlug } from '@/lib/slug';

const ALLOWED_REMOTE_HOSTS = new Set(['res.cloudinary.com']);

function inferExtension(contentType: string | null, url: string): string {
  if (contentType?.includes('png')) return 'png';
  if (contentType?.includes('webp')) return 'webp';
  if (contentType?.includes('gif')) return 'gif';
  const match = url.match(/\.(jpg|jpeg|png|webp|gif)(?:\?|$)/i);
  if (match) return match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  return 'jpg';
}

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get('slug') || '';
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: 'Invalid post slug.' }, { status: 400 });
  }

  const post = await getPublishedPostBySlug(slug);
  if (!post || post.post_type !== 'image' || !post.image_url) {
    return NextResponse.json({ error: 'Image post not found.' }, { status: 404 });
  }

  const imageUrl = post.image_url;

  try {
    // Handle locally uploaded preview media
    if (imageUrl.startsWith('/api/media/')) {
      const filename = imageUrl.slice('/api/media/'.length);
      if (!/^[a-f0-9]+\.(jpg|png|webp|gif)$/i.test(filename)) {
        return NextResponse.json({ error: 'Invalid media asset.' }, { status: 400 });
      }
      const fs = await import('node:fs/promises');
      const path = await import('node:path');
      const uploadsDir = path.resolve(process.cwd(), '.data', 'uploads');
      const targetPath = path.join(uploadsDir, filename);
      if (!targetPath.startsWith(uploadsDir + path.sep)) {
        return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
      }
      const bytes = await fs.readFile(targetPath);
      const ext = filename.split('.').pop() || 'jpg';
      return new NextResponse(bytes, {
        status: 200,
        headers: {
          'Content-Type': ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : ext === 'gif' ? 'image/gif' : 'image/jpeg',
          'Content-Disposition': `attachment; filename="funny-chobi-${post.slug}.${ext}"`,
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    // Handle relative static /images/ assets via internal origin fetch or local public dir
    if (imageUrl.startsWith('/images/')) {
      const safeRel = imageUrl.slice('/images/'.length);
      if (!/^[a-zA-Z0-9._-]+$/.test(safeRel)) {
        return NextResponse.json({ error: 'Invalid image path.' }, { status: 400 });
      }

      // Try origin fetch first (works on Cloudflare Workers Assets AND Node.js), fallback to disk on Node.js
      let bytes: ArrayBuffer | null = null;
      let contentType = 'image/jpeg';

      try {
        const originUrl = new URL(imageUrl, req.nextUrl.origin);
        const assetRes = await fetch(originUrl.toString());
        if (assetRes.ok) {
          bytes = await assetRes.arrayBuffer();
          contentType = assetRes.headers.get('content-type') || contentType;
        }
      } catch {
        // Fallback to filesystem on Node.js
      }

      if (!bytes) {
        const fs = await import('node:fs/promises');
        const path = await import('node:path');
        const publicImagesDir = path.resolve(process.cwd(), 'public', 'images');
        const targetPath = path.join(publicImagesDir, safeRel);
        if (!targetPath.startsWith(publicImagesDir + path.sep)) {
          return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
        }
        const fileBuf = await fs.readFile(targetPath);
        bytes = fileBuf.buffer.slice(fileBuf.byteOffset, fileBuf.byteOffset + fileBuf.byteLength) as ArrayBuffer;
      }

      const ext = inferExtension(contentType, imageUrl);
      return new NextResponse(bytes, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Content-Disposition': `attachment; filename="funny-chobi-${post.slug}.${ext}"`,
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    // Handle allowlisted remote Cloudinary URLs safely (prevents SSRF)
    const parsed = new URL(imageUrl);
    if (parsed.protocol !== 'https:' || !ALLOWED_REMOTE_HOSTS.has(parsed.hostname)) {
      return NextResponse.json({ error: 'Image host not permitted for download proxy.' }, { status: 403 });
    }

    const upstream = await fetch(parsed.toString());
    if (!upstream.ok) {
      return NextResponse.json({ error: 'Could not retrieve image from storage.' }, { status: 502 });
    }

    const contentType = upstream.headers.get('content-type') || 'image/jpeg';
    const ext = inferExtension(contentType, imageUrl);
    const body = await upstream.arrayBuffer();

    return new NextResponse(body, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename="funny-chobi-${post.slug}.${ext}"`,
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to prepare image download.' }, { status: 500 });
  }
}
