import Link from 'next/link';
import { connection } from 'next/server';
import { formatDate, getPosts, publication } from './posts';

const ornaments = ['❋', '✧', '✶'];

export const metadata = {
  title: 'writing · maya lekhi',
  description: 'ramblings, a public journal by maya lekhi',
};

export default async function Writing() {
  await connection();
  const posts = await getPosts();
  const byYear = new Map<string, NonNullable<typeof posts>>();
  for (const post of posts ?? []) {
    const year = formatDate(post.date, 'year');
    const group = byYear.get(year);
    if (group) group.push(post);
    else byYear.set(year, [post]);
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10 sm:px-12 sm:py-16">
      <h1 className="mb-12 text-6xl md:text-7xl lg:text-8xl tracking-tight">writing</h1>
      {Array.from(byYear, ([year, entries]) => (
        <section key={year} className="mt-12">
          <h2 className="group mb-5 flex w-fit items-center gap-2.5 text-4xl font-medium tracking-tight">
            {year}
            <span
              aria-hidden="true"
              className="text-2xl font-normal leading-none text-white/80 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-12"
            >
              {ornaments[Number(year) % ornaments.length]}
            </span>
          </h2>
          <ul className="divide-y divide-gray-800 border-y border-gray-800">
            {entries.map(post => (
              <li key={post.slug}>
                <Link href={`/writing/${post.slug}`} prefetch={false}
                  className="group grid gap-2 py-7 sm:grid-cols-[6rem_1fr_auto]">
                  <time dateTime={post.date} className="font-mono text-sm uppercase text-gray-400 sm:mt-0.5">
                    {formatDate(post.date, 'monthDay')}
                  </time>
                  <div>
                    <h3 className="text-base group-hover:underline underline-offset-4">{post.title}</h3>
                    <p className="mt-1 text-gray-400">{post.subtitle}</p>
                  </div>
                  <span aria-hidden className="hidden sm:block text-xl text-gray-500 group-hover:text-white">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!posts?.length && (
        <p className="mt-8 text-gray-400">
          {posts ? 'no posts yet.' : 'couldn’t load posts right now.'}{' '}
          <a className="underline" href={publication}>visit substack ↗</a>
        </p>
      )}
    </main>
  );
}
