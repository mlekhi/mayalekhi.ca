import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import Parser from 'rss-parser';

export const publication = 'https://mayalekhi.substack.com';

// Hide a post here using the part of its URL after /p/.
const hiddenPosts = new Set<string>([
  // 'example-post',
]);

// Cache successful parses so a failed refresh keeps the last good feed.
const loadFeed = unstable_cache(async () => {
  const response = await fetch(`${publication}/feed`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`Substack returned ${response.status}`);

  const feed = await new Parser<{}, { 'content:encoded'?: string }>().parseString(await response.text());
  return feed.items.flatMap(item => {
    if (!item.link?.startsWith(`${publication}/p/`) || !item.title || !item.isoDate) return [];
    const slug = new URL(item.link).pathname.split('/')[2];
    if (!slug) return [];

    return [{
      slug,
      title: item.title.trim(),
      subtitle: item.contentSnippet,
      cover: item.enclosure?.type?.startsWith('image/') ? item.enclosure.url : undefined,
      url: item.link,
      date: item.isoDate,
      body: item['content:encoded'] || '',
    }];
  });
}, ['maya-substack-feed'], { revalidate: 3600 });

export const getPosts = cache(async () => {
  try {
    const posts = await loadFeed();
    return posts.filter(post => !hiddenPosts.has(post.slug));
  } catch (error) {
    console.error('Could not load Substack', error);
    return null;
  }
});

export function formatDate(date: string, style: 'full' | 'year' | 'monthDay' = 'full') {
  return new Date(date).toLocaleDateString('en-US', {
    timeZone: 'America/Los_Angeles',
    month: style === 'year' ? undefined : 'short',
    day: style === 'year' ? undefined : 'numeric',
    year: style === 'monthDay' ? undefined : 'numeric',
  });
}
