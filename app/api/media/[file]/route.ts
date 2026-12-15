import { NextRequest, NextResponse } from 'next/server';

const MIME_MAP: Record<string, string> = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ file: string }> }
) {
  const { file } = await context.params;
  if (!/^[a-f0-9]+\.(jpg|png|webp|gif)$/i.test(file)) {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  }

  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const uploadsDir = path.resolve(process.cwd(), '.data', 'uploads');
    const targetPath = path.join(uploadsDir, file);
    if (!targetPath.startsWith(uploadsDir + path.sep)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
    }

    const bytes = await fs.readFile(targetPath);
    const ext = file.split('.').pop()?.toLowerCase() || 'jpg';
    return new NextResponse(bytes, {
      status: 200,
      headers: {
        'Content-Type': MIME_MAP[ext] || 'image/jpeg',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Media not found.' }, { status: 404 });
  }
}
