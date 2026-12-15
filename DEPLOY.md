# Funny Chobi — Production Setup & Cloudflare Workers Deployment Guide

## 1. Configure Cloudflare D1 Database

1. Authenticate Wrangler with your Cloudflare account:
   ```bash
   npx wrangler login
   ```
2. Create the D1 database:
   ```bash
   npx wrangler d1 create funny-chobi-db
   ```
3. Copy the returned `database_id` into `wrangler.jsonc` under `d1_databases[0].database_id`.
4. Apply the initial schema migration (and optional starter posts):
   ```bash
   npx wrangler d1 migrations apply funny-chobi-db --remote
   # Optional starter posts:
   npx wrangler d1 execute funny-chobi-db --remote --file=migrations/0002_seed.sql
   ```

## 2. Configure Cloudinary Image Storage

1. Create a free or paid account at [cloudinary.com](https://cloudinary.com).
2. From the **Dashboard / Programmable Media** page, copy:
   - `Cloud Name`
   - `API Key`
   - `API Secret`
3. Upload secrets securely to Cloudflare Workers (never commit them or prefix with `NEXT_PUBLIC_`):
   ```bash
   npx wrangler secret put CLOUDINARY_CLOUD_NAME
   npx wrangler secret put CLOUDINARY_API_KEY
   npx wrangler secret put CLOUDINARY_API_SECRET
   ```

## 3. Set Admin Credentials Securely

1. Generate a PBKDF2-SHA256 password hash locally:
   ```bash
   node scripts/hash-password.mjs "YourStrongOwnerPassword123!"
   ```
2. Store the hash and a strong session signing key (32+ random characters) as Cloudflare Worker secrets:
   ```bash
   npx wrangler secret put ADMIN_PASSWORD_HASH
   npx wrangler secret put SESSION_SECRET
   ```
3. Set `ADMIN_USERNAME` in `wrangler.jsonc` under `vars` (defaults to `admin@funnychobi.com`).

## 4. Configure Environment Variables

Non-secret configuration lives in `wrangler.jsonc` (`vars`):
- `NEXT_PUBLIC_SITE_URL`: Your production canonical URL (e.g., `https://funnychobi.com`).
- `NEXT_PUBLIC_LOGO_URL`: Custom logo image URL or `/images/logo-funny-chobi.jpg`.
- `NEXT_PUBLIC_COVER_URL`: Custom cover image URL or `/images/cover-funny-chobi.jpg`.
- `ADMIN_USERNAME`: Owner login email or username.
- `CLOUDINARY_UPLOAD_FOLDER`: Target Cloudinary folder (e.g., `funny-chobi`).

Secret variables (configured via `wrangler secret put` or local `.env.local`):
- `ADMIN_PASSWORD_HASH`
- `SESSION_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

## 5. Build & Deploy with OpenNext Cloudflare

If deploying from Cloudflare Workers Builds (Git integration):
- **Build command**: `npx opennextjs-cloudflare build` (or `npm run build` — `scripts/build.mjs` automatically detects `WORKERS_CI` and runs OpenNext)
- **Deploy command**: `npx wrangler deploy`

If deploying manually from your terminal:
```bash
npm install
npm run deploy
```

## 6. Connect a Custom Domain

1. In the Cloudflare Dashboard, go to **Workers & Pages** → **funny-chobi** → **Settings** → **Domains & Routes**.
2. Click **Add** → **Custom Domain** and enter your domain (e.g., `funnychobi.com` or `www.funnychobi.com`) managed on Cloudflare DNS.
3. Update `NEXT_PUBLIC_SITE_URL` in `wrangler.jsonc` to match your custom domain (`https://funnychobi.com`) and redeploy so canonical tags, Open Graph previews, and `sitemap.xml` point to your live domain.
