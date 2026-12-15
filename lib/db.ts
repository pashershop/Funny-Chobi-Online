import type { D1Database } from '@/types/cloudflare';
import type {
  DashboardStats,
  Post,
  PostCreateInput,
  PostStatus,
  PostType,
  PostUpdateInput,
} from '@/types/post';
import { getCloudflareEnv } from '@/lib/cloudflare';
import { generateSlug, isSafeHttpOrRelativeUrl, isValidSlug } from '@/lib/slug';

interface LocalStoreData {
  posts: Post[];
  adminConfig: Record<string, { value: string; updated_at: string }>;
}

const SEED_POSTS: Post[] = [
  {
    id: 'post_seed_001',
    slug: 'executive-cat-quarterly-review',
    post_type: 'image',
    title: null,
    content: 'He called an emergency 8:00 AM meeting just to ask why the treat budget was flat in Q3.',
    image_url: '/images/post-cat-ceo.jpg',
    image_public_id: null,
    status: 'published',
    created_at: '2026-12-14T09:00:00.000Z',
    updated_at: '2026-12-14T09:00:00.000Z',
    published_at: '2026-12-14T09:00:00.000Z',
  },
  {
    id: 'post_seed_002',
    slug: 'two-minute-nap-theory',
    post_type: 'text',
    title: 'The Two-Minute Nap Illusion',
    content:
      'Me: I will close my eyes for literally five minutes.\n\nAlso me waking up: What century is it, why are my shoes still on, and who moved the sun to the wrong side of the sky?',
    image_url: null,
    image_public_id: null,
    status: 'published',
    created_at: '2026-12-13T16:30:00.000Z',
    updated_at: '2026-12-13T16:30:00.000Z',
    published_at: '2026-12-13T16:30:00.000Z',
  },
  {
    id: 'post_seed_003',
    slug: 'monday-morning-dosage',
    post_type: 'image',
    title: null,
    content:
      'Left: "Just a small cup to be polite."\nRight: "Do not speak to me until the bucket is empty."',
    image_url: '/images/post-monday-coffee.jpg',
    image_public_id: null,
    status: 'published',
    created_at: '2026-12-12T11:15:00.000Z',
    updated_at: '2026-12-12T11:15:00.000Z',
    published_at: '2026-12-12T11:15:00.000Z',
  },
  {
    id: 'post_seed_004',
    slug: 'park-gate-head-of-security',
    post_type: 'image',
    title: null,
    content: 'No bread crumbs, no entry. Please step back behind the velvet rope.',
    image_url: '/images/post-pigeon-security.jpg',
    image_public_id: null,
    status: 'published',
    created_at: '2026-12-11T14:45:00.000Z',
    updated_at: '2026-12-11T14:45:00.000Z',
    published_at: '2026-12-11T14:45:00.000Z',
  },
  {
    id: 'post_seed_005',
    slug: 'replying-per-my-last-email',
    post_type: 'text',
    title: 'Modern Corporate Poetry',
    content:
      'Writing "Hope this helps!" at the end of an email is the closest modern civilization gets to throwing a polite smoke grenade and walking away in slow motion.',
    image_url: null,
    image_public_id: null,
    status: 'published',
    created_at: '2026-12-10T18:20:00.000Z',
    updated_at: '2026-12-10T18:20:00.000Z',
    published_at: '2026-12-10T18:20:00.000Z',
  },
  {
    id: 'post_seed_006',
    slug: 'router-prayer-circle',
    post_type: 'image',
    title: null,
    content:
      'When the meeting starts in 90 seconds and the signal drops to one bar, diplomacy ends and ritual begins.',
    image_url: '/images/post-wifi-router.jpg',
    image_public_id: null,
    status: 'published',
    created_at: '2026-12-09T20:10:00.000Z',
    updated_at: '2026-12-09T20:10:00.000Z',
    published_at: '2026-12-09T20:10:00.000Z',
  },
];

const memoryRateLimits = new Map<string, { count: number; resetAt: number }>();
const MEMORY_STORE_SYMBOL = Symbol.for('funny-chobi-memory-store');

function getMemoryStore(): LocalStoreData {
  const g = globalThis as Record<symbol, LocalStoreData | undefined>;
  if (!g[MEMORY_STORE_SYMBOL]) {
    g[MEMORY_STORE_SYMBOL] = {
      posts: [...SEED_POSTS],
      adminConfig: {},
    };
  }
  return g[MEMORY_STORE_SYMBOL]!;
}

function isD1Database(value: unknown): value is D1Database {
  return (
    Boolean(value) &&
    typeof value === 'object' &&
    typeof (value as D1Database).prepare === 'function' &&
    typeof (value as D1Database).batch === 'function'
  );
}

export function getD1(): D1Database | null {
  const env = getCloudflareEnv();
  if (isD1Database(env.DB)) {
    return env.DB;
  }
  for (const val of Object.values(env)) {
    if (isD1Database(val)) {
      return val;
    }
  }
  return null;
}

let d1ReadyPromise: Promise<void> | null = null;
let lastD1Instance: D1Database | null = null;

async function ensureD1Ready(db: D1Database): Promise<void> {
  if (lastD1Instance !== db) {
    lastD1Instance = db;
    d1ReadyPromise = null;
  }
  if (d1ReadyPromise) {
    return d1ReadyPromise;
  }

  d1ReadyPromise = (async () => {
    try {
      await db.batch([
        db.prepare(
          `CREATE TABLE IF NOT EXISTS posts (
             id TEXT PRIMARY KEY,
             slug TEXT NOT NULL UNIQUE,
             post_type TEXT NOT NULL CHECK (post_type IN ('image', 'text')),
             title TEXT,
             content TEXT NOT NULL,
             image_url TEXT,
             image_public_id TEXT,
             status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
             created_at TEXT NOT NULL,
             updated_at TEXT NOT NULL,
             published_at TEXT
           )`
        ),
        db.prepare(
          `CREATE INDEX IF NOT EXISTS idx_posts_status_published
           ON posts (status, published_at DESC, created_at DESC)`
        ),
        db.prepare(
          `CREATE INDEX IF NOT EXISTS idx_posts_type_status_published
           ON posts (post_type, status, published_at DESC)`
        ),
        db.prepare(
          `CREATE UNIQUE INDEX IF NOT EXISTS idx_posts_slug
           ON posts (slug)`
        ),
        db.prepare(
          `CREATE TABLE IF NOT EXISTS admin_config (
             key TEXT PRIMARY KEY,
             value TEXT NOT NULL,
             updated_at TEXT NOT NULL
           )`
        ),
        db.prepare(
          `CREATE TABLE IF NOT EXISTS rate_limits (
             key TEXT PRIMARY KEY,
             count INTEGER NOT NULL,
             reset_at INTEGER NOT NULL
           )`
        ),
      ]);

      const countRow = await db
        .prepare('SELECT COUNT(*) AS cnt FROM posts')
        .first<{ cnt: number }>();
      const seededFlag = await db
        .prepare('SELECT value FROM admin_config WHERE key = ? LIMIT 1')
        .bind('seeded_v1')
        .first<{ value: string }>();

      if (Number(countRow?.cnt ?? 0) === 0 && !seededFlag) {
        const now = new Date().toISOString();
        await db.batch([
          ...SEED_POSTS.map((p) =>
            db
              .prepare(
                `INSERT OR IGNORE INTO posts (
                   id, slug, post_type, title, content, image_url, image_public_id, status, created_at, updated_at, published_at
                 ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
              )
              .bind(
                p.id,
                p.slug,
                p.post_type,
                p.title,
                p.content,
                p.image_url,
                p.image_public_id,
                p.status,
                p.created_at,
                p.updated_at,
                p.published_at
              )
          ),
          db
            .prepare(
              `INSERT OR IGNORE INTO admin_config (key, value, updated_at) VALUES (?, ?, ?)`
            )
            .bind('seeded_v1', '1', now),
        ]);
      }
    } catch (err) {
      d1ReadyPromise = null;
      console.error('[funny-chobi][db] D1 initialization failed:', err);
      throw err;
    }
  })();

  return d1ReadyPromise;
}

async function getReadyD1(): Promise<D1Database | null> {
  const db = getD1();
  if (!db) return null;
  await ensureD1Ready(db);
  return db;
}

async function readLocalStore(): Promise<LocalStoreData> {
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const dataDir = path.resolve(process.cwd(), '.data');
    const filePath = path.join(dataDir, 'funny-chobi.json');

    try {
      const raw = await fs.readFile(filePath, 'utf8');
      const parsed = JSON.parse(raw) as LocalStoreData;
      if (Array.isArray(parsed.posts)) {
        return {
          posts: parsed.posts,
          adminConfig: parsed.adminConfig || {},
        };
      }
    } catch {
      // Initialize local store on first read
    }

    const initial: LocalStoreData = {
      posts: [...SEED_POSTS],
      adminConfig: {},
    };
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  } catch {
    // Cloudflare Workers runtime has no writable filesystem; return in-memory store safely
    return getMemoryStore();
  }
}

async function writeLocalStore(data: LocalStoreData): Promise<void> {
  const g = globalThis as Record<symbol, LocalStoreData | undefined>;
  g[MEMORY_STORE_SYMBOL] = data;

  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const dataDir = path.resolve(process.cwd(), '.data');
    const filePath = path.join(dataDir, 'funny-chobi.json');
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // Ignore filesystem errors in read-only edge runtimes
  }
}

function sortPostsReverseChronological(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => {
    const timeA = new Date(a.published_at || a.created_at).getTime();
    const timeB = new Date(b.published_at || b.created_at).getTime();
    return timeB - timeA;
  });
}

async function ensureUniqueSlug(desiredSlug: string, excludeId?: string): Promise<string> {
  const base = isValidSlug(desiredSlug) ? desiredSlug : generateSlug(desiredSlug);
  const db = await getReadyD1();

  if (db) {
    let candidate = base;
    for (let attempt = 0; attempt < 20; attempt++) {
      const existing = excludeId
        ? await db
            .prepare('SELECT id FROM posts WHERE slug = ? AND id != ? LIMIT 1')
            .bind(candidate, excludeId)
            .first<{ id: string }>()
        : await db
            .prepare('SELECT id FROM posts WHERE slug = ? LIMIT 1')
            .bind(candidate)
            .first<{ id: string }>();
      if (!existing) return candidate;
      candidate = `${base}-${attempt + 2}`;
    }
    return `${base}-${Date.now().toString(36)}`;
  }

  const store = await readLocalStore();
  let candidate = base;
  for (let attempt = 0; attempt < 20; attempt++) {
    const conflict = store.posts.some((p) => p.slug === candidate && p.id !== excludeId);
    if (!conflict) return candidate;
    candidate = `${base}-${attempt + 2}`;
  }
  return `${base}-${Date.now().toString(36)}`;
}

export async function getPublishedPosts(postType?: PostType): Promise<Post[]> {
  const db = await getReadyD1();
  if (db) {
    const query = postType
      ? `SELECT id, slug, post_type, title, content, image_url, image_public_id, status, created_at, updated_at, published_at
         FROM posts
         WHERE status = 'published' AND post_type = ?
         ORDER BY COALESCE(published_at, created_at) DESC, created_at DESC`
      : `SELECT id, slug, post_type, title, content, image_url, image_public_id, status, created_at, updated_at, published_at
         FROM posts
         WHERE status = 'published'
         ORDER BY COALESCE(published_at, created_at) DESC, created_at DESC`;

    const stmt = postType ? db.prepare(query).bind(postType) : db.prepare(query);
    const result = await stmt.all<Post>();
    return result.results ?? [];
  }

  const store = await readLocalStore();
  const filtered = store.posts.filter(
    (p) => p.status === 'published' && (!postType || p.post_type === postType)
  );
  return sortPostsReverseChronological(filtered);
}

export async function getPublishedPostBySlug(slug: string): Promise<Post | null> {
  if (!isValidSlug(slug)) return null;
  const db = await getReadyD1();
  if (db) {
    return db
      .prepare(
        `SELECT id, slug, post_type, title, content, image_url, image_public_id, status, created_at, updated_at, published_at
         FROM posts
         WHERE slug = ? AND status = 'published'
         LIMIT 1`
      )
      .bind(slug)
      .first<Post>();
  }

  const store = await readLocalStore();
  return store.posts.find((p) => p.slug === slug && p.status === 'published') ?? null;
}

export async function getPublishedCounts(): Promise<{ total: number; image: number; text: number }> {
  const db = await getReadyD1();
  if (db) {
    const row = await db
      .prepare(
        `SELECT
           COUNT(*) AS total,
           SUM(CASE WHEN post_type = 'image' THEN 1 ELSE 0 END) AS image_count,
           SUM(CASE WHEN post_type = 'text' THEN 1 ELSE 0 END) AS text_count
         FROM posts
         WHERE status = 'published'`
      )
      .first<{ total: number; image_count: number | null; text_count: number | null }>();
    return {
      total: Number(row?.total ?? 0),
      image: Number(row?.image_count ?? 0),
      text: Number(row?.text_count ?? 0),
    };
  }

  const published = await getPublishedPosts();
  return {
    total: published.length,
    image: published.filter((p) => p.post_type === 'image').length,
    text: published.filter((p) => p.post_type === 'text').length,
  };
}

export async function getAllPostsAdmin(filters?: {
  search?: string;
  postType?: PostType | 'all';
  status?: PostStatus | 'all';
}): Promise<Post[]> {
  const db = await getReadyD1();
  let rows: Post[];

  if (db) {
    const result = await db
      .prepare(
        `SELECT id, slug, post_type, title, content, image_url, image_public_id, status, created_at, updated_at, published_at
         FROM posts
         ORDER BY created_at DESC`
      )
      .all<Post>();
    rows = result.results ?? [];
  } else {
    const store = await readLocalStore();
    rows = [...store.posts].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  return rows.filter((post) => {
    if (filters?.postType && filters.postType !== 'all' && post.post_type !== filters.postType) {
      return false;
    }
    if (filters?.status && filters.status !== 'all' && post.status !== filters.status) {
      return false;
    }
    if (filters?.search && filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      const matchesTitle = (post.title || '').toLowerCase().includes(q);
      const matchesContent = post.content.toLowerCase().includes(q);
      const matchesSlug = post.slug.toLowerCase().includes(q);
      if (!matchesTitle && !matchesContent && !matchesSlug) return false;
    }
    return true;
  });
}

export async function getPostByIdAdmin(id: string): Promise<Post | null> {
  const db = await getReadyD1();
  if (db) {
    return db
      .prepare(
        `SELECT id, slug, post_type, title, content, image_url, image_public_id, status, created_at, updated_at, published_at
         FROM posts
         WHERE id = ?
         LIMIT 1`
      )
      .bind(id)
      .first<Post>();
  }

  const store = await readLocalStore();
  return store.posts.find((p) => p.id === id) ?? null;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const db = await getReadyD1();
  if (db) {
    const row = await db
      .prepare(
        `SELECT
           COUNT(*) AS totalPosts,
           SUM(CASE WHEN status = 'published' THEN 1 ELSE 0 END) AS publishedPosts,
           SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) AS draftPosts,
           SUM(CASE WHEN post_type = 'image' THEN 1 ELSE 0 END) AS imagePosts,
           SUM(CASE WHEN post_type = 'text' THEN 1 ELSE 0 END) AS textPosts
         FROM posts`
      )
      .first<{
        totalPosts: number;
        publishedPosts: number | null;
        draftPosts: number | null;
        imagePosts: number | null;
        textPosts: number | null;
      }>();

    return {
      totalPosts: Number(row?.totalPosts ?? 0),
      publishedPosts: Number(row?.publishedPosts ?? 0),
      draftPosts: Number(row?.draftPosts ?? 0),
      imagePosts: Number(row?.imagePosts ?? 0),
      textPosts: Number(row?.textPosts ?? 0),
    };
  }

  const store = await readLocalStore();
  return {
    totalPosts: store.posts.length,
    publishedPosts: store.posts.filter((p) => p.status === 'published').length,
    draftPosts: store.posts.filter((p) => p.status === 'draft').length,
    imagePosts: store.posts.filter((p) => p.post_type === 'image').length,
    textPosts: store.posts.filter((p) => p.post_type === 'text').length,
  };
}

export async function createPost(input: PostCreateInput): Promise<Post> {
  const now = new Date().toISOString();
  const id = `post_${globalThis.crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`;
  const rawSlugSource = input.slug?.trim() || input.title?.trim() || input.content.slice(0, 48);
  const slug = await ensureUniqueSlug(generateSlug(rawSlugSource, input.post_type));

  const cleanImageUrl =
    input.post_type === 'image' && isSafeHttpOrRelativeUrl(input.image_url)
      ? input.image_url!.trim()
      : null;

  const post: Post = {
    id,
    slug,
    post_type: input.post_type,
    title: input.post_type === 'text' && input.title?.trim() ? input.title.trim() : null,
    content: input.content.trim(),
    image_url: cleanImageUrl,
    image_public_id: input.post_type === 'image' ? input.image_public_id?.trim() || null : null,
    status: input.status,
    created_at: now,
    updated_at: now,
    published_at: input.status === 'published' ? now : null,
  };

  const db = await getReadyD1();
  if (db) {
    await db
      .prepare(
        `INSERT INTO posts (
           id, slug, post_type, title, content, image_url, image_public_id, status, created_at, updated_at, published_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        post.id,
        post.slug,
        post.post_type,
        post.title,
        post.content,
        post.image_url,
        post.image_public_id,
        post.status,
        post.created_at,
        post.updated_at,
        post.published_at
      )
      .run();
    return post;
  }

  const store = await readLocalStore();
  store.posts.unshift(post);
  await writeLocalStore(store);
  return post;
}

export async function updatePost(id: string, input: PostUpdateInput): Promise<Post | null> {
  const existing = await getPostByIdAdmin(id);
  if (!existing) return null;

  const now = new Date().toISOString();
  const nextType = input.post_type ?? existing.post_type;
  const nextStatus = input.status ?? existing.status;

  let nextSlug = existing.slug;
  if (typeof input.slug === 'string' && input.slug.trim() && input.slug.trim() !== existing.slug) {
    nextSlug = await ensureUniqueSlug(generateSlug(input.slug.trim(), nextType), existing.id);
  }

  const nextImageUrl =
    nextType === 'image'
      ? input.image_url !== undefined
        ? isSafeHttpOrRelativeUrl(input.image_url)
          ? input.image_url!.trim()
          : null
        : existing.image_url
      : null;

  const nextImagePublicId =
    nextType === 'image'
      ? input.image_public_id !== undefined
        ? input.image_public_id?.trim() || null
        : existing.image_public_id
      : null;

  const nextPublishedAt =
    nextStatus === 'published' ? existing.published_at || now : null;

  const updated: Post = {
    id: existing.id,
    slug: nextSlug,
    post_type: nextType,
    title:
      nextType === 'text'
        ? input.title !== undefined
          ? input.title?.trim() || null
          : existing.title
        : null,
    content: input.content !== undefined ? input.content.trim() : existing.content,
    image_url: nextImageUrl,
    image_public_id: nextImagePublicId,
    status: nextStatus,
    created_at: existing.created_at,
    updated_at: now,
    published_at: nextPublishedAt,
  };

  const db = await getReadyD1();
  if (db) {
    await db
      .prepare(
        `UPDATE posts
         SET slug = ?, post_type = ?, title = ?, content = ?, image_url = ?, image_public_id = ?, status = ?, updated_at = ?, published_at = ?
         WHERE id = ?`
      )
      .bind(
        updated.slug,
        updated.post_type,
        updated.title,
        updated.content,
        updated.image_url,
        updated.image_public_id,
        updated.status,
        updated.updated_at,
        updated.published_at,
        updated.id
      )
      .run();
    return updated;
  }

  const store = await readLocalStore();
  const idx = store.posts.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  store.posts[idx] = updated;
  await writeLocalStore(store);
  return updated;
}

export async function deletePost(id: string): Promise<Post | null> {
  const existing = await getPostByIdAdmin(id);
  if (!existing) return null;

  const db = await getReadyD1();
  if (db) {
    await db.prepare('DELETE FROM posts WHERE id = ?').bind(id).run();
    return existing;
  }

  const store = await readLocalStore();
  store.posts = store.posts.filter((p) => p.id !== id);
  await writeLocalStore(store);
  return existing;
}

export async function getAdminConfigValue(key: string): Promise<string | null> {
  const db = await getReadyD1();
  if (db) {
    const row = await db
      .prepare('SELECT value FROM admin_config WHERE key = ? LIMIT 1')
      .bind(key)
      .first<{ value: string }>();
    return row?.value ?? null;
  }

  const store = await readLocalStore();
  return store.adminConfig[key]?.value ?? null;
}

export async function setAdminConfigValue(key: string, value: string): Promise<void> {
  const now = new Date().toISOString();
  const db = await getReadyD1();
  if (db) {
    await db
      .prepare(
        `INSERT INTO admin_config (key, value, updated_at)
         VALUES (?, ?, ?)
         ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
      )
      .bind(key, value, now)
      .run();
    return;
  }

  const store = await readLocalStore();
  store.adminConfig[key] = { value, updated_at: now };
  await writeLocalStore(store);
}

export async function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const now = Date.now();
  const db = await getReadyD1();

  if (db) {
    try {
      const row = await db
        .prepare('SELECT count, reset_at FROM rate_limits WHERE key = ? LIMIT 1')
        .bind(key)
        .first<{ count: number; reset_at: number }>();

      if (!row || row.reset_at <= now) {
        const resetAt = now + windowMs;
        await db
          .prepare(
            `INSERT INTO rate_limits (key, count, reset_at)
             VALUES (?, 1, ?)
             ON CONFLICT(key) DO UPDATE SET count = 1, reset_at = excluded.reset_at`
          )
          .bind(key, resetAt)
          .run();
        return { allowed: true, retryAfterSec: 0 };
      }

      if (row.count >= maxRequests) {
        return {
          allowed: false,
          retryAfterSec: Math.max(1, Math.ceil((row.reset_at - now) / 1000)),
        };
      }

      await db
        .prepare('UPDATE rate_limits SET count = count + 1 WHERE key = ?')
        .bind(key)
        .run();
      return { allowed: true, retryAfterSec: 0 };
    } catch {
      // Fallback to in-memory limiter if rate_limits table not yet migrated
    }
  }

  const current = memoryRateLimits.get(key);
  if (!current || current.resetAt <= now) {
    memoryRateLimits.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  memoryRateLimits.set(key, current);
  return { allowed: true, retryAfterSec: 0 };
}
