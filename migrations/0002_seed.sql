-- Optional seed migration for initial Funny Chobi posts
-- Run with: npx wrangler d1 execute funny-chobi-db --remote --file=migrations/0002_seed.sql

INSERT OR IGNORE INTO posts (
  id, slug, post_type, title, content, image_url, image_public_id, status, created_at, updated_at, published_at
) VALUES
(
  'post_seed_001',
  'executive-cat-quarterly-review',
  'image',
  NULL,
  'He called an emergency 8:00 AM meeting just to ask why the treat budget was flat in Q3.',
  '/images/post-cat-ceo.jpg',
  NULL,
  'published',
  '2026-12-14T09:00:00.000Z',
  '2026-12-14T09:00:00.000Z',
  '2026-12-14T09:00:00.000Z'
),
(
  'post_seed_002',
  'two-minute-nap-theory',
  'text',
  'The Two-Minute Nap Illusion',
  'Me: I will close my eyes for literally five minutes.\n\nAlso me waking up: What century is it, why are my shoes still on, and who moved the sun to the wrong side of the sky?',
  NULL,
  NULL,
  'published',
  '2026-12-13T16:30:00.000Z',
  '2026-12-13T16:30:00.000Z',
  '2026-12-13T16:30:00.000Z'
),
(
  'post_seed_003',
  'monday-morning-dosage',
  'image',
  NULL,
  'Left: "Just a small cup to be polite."\nRight: "Do not speak to me until the bucket is empty."',
  '/images/post-monday-coffee.jpg',
  NULL,
  'published',
  '2026-12-12T11:15:00.000Z',
  '2026-12-12T11:15:00.000Z',
  '2026-12-12T11:15:00.000Z'
),
(
  'post_seed_004',
  'park-gate-head-of-security',
  'image',
  NULL,
  'No bread crumbs, no entry. Please step back behind the velvet rope.',
  '/images/post-pigeon-security.jpg',
  NULL,
  'published',
  '2026-12-11T14:45:00.000Z',
  '2026-12-11T14:45:00.000Z',
  '2026-12-11T14:45:00.000Z'
),
(
  'post_seed_005',
  'replying-per-my-last-email',
  'text',
  'Modern Corporate Poetry',
  'Writing "Hope this helps!" at the end of an email is the closest modern civilization gets to throwing a polite smoke grenade and walking away in slow motion.',
  NULL,
  NULL,
  'published',
  '2026-12-10T18:20:00.000Z',
  '2026-12-10T18:20:00.000Z',
  '2026-12-10T18:20:00.000Z'
),
(
  'post_seed_006',
  'router-prayer-circle',
  'image',
  NULL,
  'When the meeting starts in 90 seconds and the signal drops to one bar, diplomacy ends and ritual begins.',
  '/images/post-wifi-router.jpg',
  NULL,
  'published',
  '2026-12-09T20:10:00.000Z',
  '2026-12-09T20:10:00.000Z',
  '2026-12-09T20:10:00.000Z'
);
