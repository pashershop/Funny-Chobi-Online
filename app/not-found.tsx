import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { actionButtonClasses } from '@/components/ui/ActionButton';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SiteHeader />
      <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-16 text-center sm:py-20">
        <p className="font-mono text-xs text-neutral-500">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
          Post not found
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          This post may have been unpublished, moved, or deleted.
        </p>
        <Link
          href="/"
          className={actionButtonClasses({ variant: 'primary', size: 'md', className: 'mt-6' })}
        >
          Return to Funny Chobi
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
