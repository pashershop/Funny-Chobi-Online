import Link from 'next/link';

export default function SiteFooter() {
  const year = new Date().getUTCFullYear();

  return (
    <footer className="mt-16 border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-neutral-500 sm:flex-row sm:items-center sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-neutral-950">Funny Chobi</span>
          <span aria-hidden="true">·</span>
          <span>© {year} Independent Humor Page</span>
        </div>

        <nav aria-label="Footer Links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/" className="hover:text-neutral-950 hover:underline">
            Home
          </Link>
          <Link href="/photos" className="hover:text-neutral-950 hover:underline">
            Photos
          </Link>
          <Link href="/text-posts" className="hover:text-neutral-950 hover:underline">
            Text Posts
          </Link>
          <Link href="/about" className="hover:text-neutral-950 hover:underline">
            About
          </Link>
          <Link href="/privacy-policy" className="hover:text-neutral-950 hover:underline">
            Privacy Policy
          </Link>
          <Link href="/contact" className="hover:text-neutral-950 hover:underline">
            Contact Us
          </Link>
        </nav>
      </div>
    </footer>
  );
}
