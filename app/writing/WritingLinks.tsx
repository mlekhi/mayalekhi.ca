'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import type { ReactNode } from 'react';

// Only same-tab navigation from the index should use browser history.
// A new tab or a direct visit starts with no return path.
let openedFromIndex: string | undefined;

export function PostLink({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link
      href={`/writing/${slug}`}
      prefetch={false}
      onNavigate={() => { openedFromIndex = slug; }}
      className="group grid gap-2 py-7 sm:grid-cols-[6rem_1fr_auto]"
    >
      {children}
    </Link>
  );
}

export function BackToWriting({ slug }: { slug: string }) {
  const router = useRouter();
  return (
    <Link
      href="/writing"
      aria-label="Back to writing"
      className="absolute left-3 -mt-3 grid size-11 place-items-center text-gray-400 hover:text-white sm:left-0 md:-left-2"
      onNavigate={event => {
        if (openedFromIndex === slug) {
          event.preventDefault();
          router.back();
        }
      }}
    >
      <ArrowLeftIcon className="size-5" />
    </Link>
  );
}
