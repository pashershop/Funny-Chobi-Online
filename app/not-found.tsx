import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SiteHeader />
      <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
        <p className="font-mono text-xs text-neutral-500">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-950">
          Post not found
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          This post may have been unpublished, moved, or deleted.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[44px] items-center rounded-md bg-neutral-950 px-5 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          Return to Funny Chobi
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
