'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { slugify } from '@/lib/slug';
import ThemeToggle from './ThemeToggle';

// Sticky top bar. Category tabs = the site's primary navigation.
// Horizontally scrollable on mobile so many categories stay reachable.
export default function TopNav({ categories }: { categories: string[] }) {
  const pathname = usePathname();
  const tabs = [
    { label: 'All', href: '/' },
    ...categories.map((c) => ({ label: c, href: `/category/${slugify(c)}/` })),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-content items-center gap-3 px-4">
        <Link href="/" className="shrink-0 text-lg font-bold">
          DHWeb
        </Link>
        <nav className="flex flex-1 items-center gap-1 overflow-x-auto">
          {tabs.map((t) => {
            const active =
              t.href === '/'
                ? pathname === '/'
                : pathname.startsWith(t.href.replace(/\/$/, ''));
            return (
              <Link
                key={t.href}
                href={t.href}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition ${
                  active
                    ? 'bg-accent text-white'
                    : 'text-muted hover:bg-surface'
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
        <div className="shrink-0">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
