-- Demo seed posts removed intentionally; keep D1 clean for owner-published posts.
DELETE FROM posts WHERE id IN (
  'post_seed_001',
  'post_seed_002',
  'post_seed_003',
  'post_seed_004',
  'post_seed_005',
  'post_seed_006'
);
