#!/usr/bin/env node
import { execSync } from 'node:child_process';

const isInsideOpenNext =
  Boolean(process.env.OPENNEXT_INNER_BUILD) ||
  Boolean(process.env.NEXT_PRIVATE_OUTPUT_TRACE_ROOT);

const isCloudflareWorkersCI =
  Boolean(process.env.WORKERS_CI) && !isInsideOpenNext;

if (isCloudflareWorkersCI) {
  console.log('[build] Cloudflare Workers CI detected -> building .open-next/worker.js...');
  execSync('npx opennextjs-cloudflare build', {
    stdio: 'inherit',
    env: { ...process.env, OPENNEXT_INNER_BUILD: '1' },
  });
} else {
  execSync('npx next build', { stdio: 'inherit' });
}
