import { getEnvVar } from '@/lib/cloudflare';

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

interface CloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
  folder: string;
}

export function getCloudinaryConfig(): CloudinaryConfig | null {
  const cloudName = getEnvVar('CLOUDINARY_CLOUD_NAME');
  const apiKey = getEnvVar('CLOUDINARY_API_KEY');
  const apiSecret = getEnvVar('CLOUDINARY_API_SECRET');
  const folder = getEnvVar('CLOUDINARY_UPLOAD_FOLDER') || 'funny-chobi';

  if (!cloudName || !apiKey || !apiSecret) {
    return null;
  }

  return { cloudName, apiKey, apiSecret, folder };
}

export function detectImageExtensionFromMagicBytes(bytes: Uint8Array): string | null {
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'jpg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return 'png';
  }
  // GIF: GIF87a or GIF89a
  if (
    bytes[0] === 0x47 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x38
  ) {
    return 'gif';
  }
  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'webp';
  }

  return null;
}

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await globalThis.crypto.subtle.digest('SHA-1', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function signCloudinaryParams(
  params: Record<string, string>,
  apiSecret: string
): Promise<string> {
  const sorted = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&');
  return sha1Hex(`${sorted}${apiSecret}`);
}

export async function uploadImageAsset(file: File): Promise<{
  imageUrl: string;
  imagePublicId: string | null;
  provider: 'cloudinary' | 'local';
}> {
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    throw new Error('Unsupported image format. Upload JPEG, PNG, WebP, or GIF.');
  }
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Image size must be between 1 byte and 5 MB.');
  }

  const buffer = new Uint8Array(await file.arrayBuffer());
  const ext = detectImageExtensionFromMagicBytes(buffer);
  if (!ext) {
    throw new Error('File content does not match a valid JPEG, PNG, WebP, or GIF image.');
  }

  const cfg = getCloudinaryConfig();
  if (cfg) {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const signature = await signCloudinaryParams(
      { folder: cfg.folder, timestamp },
      cfg.apiSecret
    );

    const formData = new FormData();
    formData.append('file', new Blob([buffer], { type: file.type }), `upload.${ext}`);
    formData.append('api_key', cfg.apiKey);
    formData.append('timestamp', timestamp);
    formData.append('folder', cfg.folder);
    formData.append('signature', signature);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(cfg.cloudName)}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Cloudinary upload failed: ${errorText.slice(0, 160)}`);
    }

    const result = (await response.json()) as {
      secure_url?: string;
      public_id?: string;
    };

    if (!result.secure_url || !result.public_id) {
      throw new Error('Cloudinary did not return an image URL.');
    }

    return {
      imageUrl: result.secure_url,
      imagePublicId: result.public_id,
      provider: 'cloudinary',
    };
  }

  // Local preview fallback when Cloudinary credentials are not yet configured
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const uploadsDir = path.resolve(process.cwd(), '.data', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });

    const safeId = `${globalThis.crypto.randomUUID().replace(/-/g, '')}.${ext}`;
    const targetPath = path.join(uploadsDir, safeId);
    if (!targetPath.startsWith(uploadsDir + path.sep)) {
      throw new Error('Invalid upload path.');
    }
    await fs.writeFile(targetPath, buffer);

    return {
      imageUrl: `/api/media/${safeId}`,
      imagePublicId: `local:${safeId}`,
      provider: 'local',
    };
  } catch {
    throw new Error(
      'Cloudinary credentials are not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in Cloudflare Worker Secrets.'
    );
  }
}

export async function deleteImageAsset(imagePublicId: string | null | undefined): Promise<void> {
  if (!imagePublicId) return;

  if (imagePublicId.startsWith('local:')) {
    const filename = imagePublicId.slice('local:'.length);
    if (!/^[a-f0-9]+\.(jpg|png|webp|gif)$/i.test(filename)) return;
    try {
      const fs = await import('node:fs/promises');
      const path = await import('node:path');
      const uploadsDir = path.resolve(process.cwd(), '.data', 'uploads');
      const targetPath = path.join(uploadsDir, filename);
      if (targetPath.startsWith(uploadsDir + path.sep)) {
        await fs.unlink(targetPath);
      }
    } catch {
      // File already removed
    }
    return;
  }

  const cfg = getCloudinaryConfig();
  if (!cfg) return;

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signature = await signCloudinaryParams(
    { public_id: imagePublicId, timestamp },
    cfg.apiSecret
  );

  const formData = new FormData();
  formData.append('public_id', imagePublicId);
  formData.append('api_key', cfg.apiKey);
  formData.append('timestamp', timestamp);
  formData.append('signature', signature);

  await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(cfg.cloudName)}/image/destroy`,
    {
      method: 'POST',
      body: formData,
    }
  ).catch(() => {});
}
