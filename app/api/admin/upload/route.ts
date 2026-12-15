import { NextRequest, NextResponse } from 'next/server';
import { getClientIp, requireAdminApiAuth } from '@/lib/auth';
import { uploadImageAsset } from '@/lib/cloudinary';
import { checkRateLimit } from '@/lib/db';

export async function POST(req: NextRequest) {
  const auth = await requireAdminApiAuth(req);
  if (!auth.authorized) return auth.response!;

  const ip = getClientIp(req);
  const limit = await checkRateLimit(`upload:${ip}`, 30, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Upload limit reached. Try again in ${limit.retryAfterSec}s.` },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } }
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid multipart form data.' }, { status: 400 });
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No image file provided.' }, { status: 400 });
  }

  try {
    const uploaded = await uploadImageAsset(file);
    return NextResponse.json(uploaded, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Upload failed.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
