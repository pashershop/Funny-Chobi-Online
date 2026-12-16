'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { actionButtonClasses } from '@/components/ui/ActionButton';

interface AdminAuthViewProps {
  needsInitialSetup: boolean;
  defaultUsername: string;
}

export default function AdminAuthView({
  needsInitialSetup,
  defaultUsername,
}: AdminAuthViewProps) {
  const router = useRouter();
  const [username, setUsername] = useState(defaultUsername);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (needsInitialSetup && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = needsInitialSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || 'Authentication failed.');
        return;
      }

      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-14 max-w-5xl min-w-0 items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className={actionButtonClasses({ variant: 'ghost', size: 'sm', className: '-ml-2.5' })}
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Back to Funny Chobi</span>
          </Link>
          <span className="truncate font-display text-sm font-bold text-neutral-950">
            Owner Studio
          </span>
        </div>
      </header>

      <main className="mx-auto flex max-w-md flex-col justify-center px-4 py-10 sm:py-16">
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-950">
              {needsInitialSetup ? (
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Lock className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-xl font-bold tracking-tight text-neutral-950">
                {needsInitialSetup ? 'Claim Owner Access' : 'Owner Sign In'}
              </h1>
              <p className="text-xs text-neutral-500">
                {needsInitialSetup
                  ? 'Set your private publishing credentials once.'
                  : 'Private dashboard for Funny Chobi.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-semibold text-neutral-800"
              >
                Owner Email / Username
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1.5 block h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                placeholder="admin@funnychobi.com"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-neutral-800"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete={needsInitialSetup ? 'new-password' : 'current-password'}
                required
                minLength={needsInitialSetup ? 8 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 block h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                placeholder={needsInitialSetup ? 'At least 8 characters' : 'Enter password'}
              />
            </div>

            {needsInitialSetup && (
              <div>
                <label
                  htmlFor="admin-confirm-password"
                  className="block text-xs font-semibold text-neutral-800"
                >
                  Confirm Password
                </label>
                <input
                  id="admin-confirm-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-1.5 block h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                  placeholder="Re-enter password"
                />
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={actionButtonClasses({
                variant: 'primary',
                size: 'md',
                fullWidth: true,
              })}
            >
              {submitting
                ? 'Verifying…'
                : needsInitialSetup
                  ? 'Save Credentials & Continue'
                  : 'Sign In'}
            </button>
          </form>

          {needsInitialSetup && (
            <p className="mt-4 border-t border-neutral-100 pt-4 text-xs leading-relaxed text-neutral-500">
              For production Cloudflare Workers, you can also set{' '}
              <span className="font-mono text-neutral-800">ADMIN_PASSWORD_HASH</span> as an
              environment secret, which always takes precedence.
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
