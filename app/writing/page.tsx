import Link from 'next/link';
import { connection } from 'next/server';
import { formatDate, getPosts, publication } from './posts';

export const metadata = {
  title: 'writing · maya lekhi',
  description: 'ramblings, a public journal by maya lekhi',
};

export default async function Writing() {
  await connection();
  const posts = await getPosts();

  return (
    <main className="mx-auto max-w-4xl px-6 py-10 sm:px-12 sm:py-16">
      <nav className="flex justify-between text-sm text-gray-400">
        <Link href="/" className="hover:text-white">← maya lekhi</Link>
        <a href={publication} className="hover:text-white">substack ↗</a>
      </nav>
      <h1 className="mt-16 mb-12 text-6xl sm:text-8xl tracking-tight">writing</h1>
      <ul className="divide-y divide-gray-800 border-y border-gray-800">
        {posts?.map(post => (
          <li key={post.slug}>
            <Link href={`/writing/${post.slug}`} prefetch={false}
              className="group grid gap-2 py-7 sm:grid-cols-[9rem_1fr_auto]">
              <time dateTime={post.date} className="font-mono text-xs uppercase text-gray-400 sm:mt-2">
                {formatDate(post.date)}
              </time>
              <div>
                <h2 className="text-2xl tracking-tight group-hover:underline underline-offset-4">{post.title}</h2>
                <p className="mt-1 text-gray-400">{post.subtitle}</p>
              </div>
              <span aria-hidden className="hidden sm:block text-xl text-gray-500 group-hover:text-white">→</span>
            </Link>
          </li>
        ))}
      </ul>
      {!posts?.length && (
        <p className="mt-8 text-gray-400">
          {posts ? 'no posts yet.' : 'couldn’t load posts right now.'}{' '}
          <a className="underline" href={publication}>visit substack ↗</a>
        </p>
      )}
    </main>
  );
}
