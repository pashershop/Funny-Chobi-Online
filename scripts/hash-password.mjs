#!/usr/bin/env node
import { randomBytes, pbkdf2Sync } from 'node:crypto';

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error('Usage: node scripts/hash-password.mjs "<your-strong-password>"');
  console.error('Password must be at least 8 characters.');
  process.exit(1);
}

const iterations = 100000;
const salt = randomBytes(16);
const derived = pbkdf2Sync(password, salt, iterations, 32, 'sha256');
const formatted = `pbkdf2_sha256$${iterations}$${salt.toString('hex')}$${derived.toString('hex')}`;

console.log('\nGenerated ADMIN_PASSWORD_HASH:\n');
console.log(formatted);
console.log('\nSet it in Cloudflare Workers with:');
console.log('  npx wrangler secret put ADMIN_PASSWORD_HASH\n');
