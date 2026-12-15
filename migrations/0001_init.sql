-- Migration: 0001_init
-- Cloudflare D1 schema for Funny Chobi

CREATE TABLE IF NOT EXISTS posts (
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
);

CREATE INDEX IF NOT EXISTS idx_posts_status_published
  ON posts (status, published_at DESC, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_posts_type_status_published
  ON posts (post_type, status, published_at DESC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_posts_slug
  ON posts (slug);

CREATE TABLE IF NOT EXISTS admin_config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  reset_at INTEGER NOT NULL
);
