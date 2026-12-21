import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { notFound } from 'next/navigation';
import { decodeHTMLStrict } from 'entities';
import sanitizeHtml from 'sanitize-html';
import { formatDate, getPosts, publication } from '../posts';
import styles from './article.module.css';

type Props = { params: Promise<{ slug: string }> };

async function findPost({ params }: Props) {
  const { slug } = await params;
  const posts = await getPosts();
  if (!posts) return null;
  const post = posts.find(post => post.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const post = await findPost(props);
  if (!post) return { title: 'writing · maya lekhi' };
  const preview = {
    title: post.title,
    description: post.subtitle,
    images: [post.cover || 'https://www.mayalekhi.ca/gradients/pink-yellow.png'],
  };

  return {
    title: `${post.title} · maya lekhi`,
    description: post.subtitle,
    alternates: { canonical: post.url },
    openGraph: {
      ...preview,
      type: 'article',
      url: `https://www.mayalekhi.ca/writing/${post.slug}`,
      publishedTime: post.date,
    },
    twitter: { ...preview, card: 'summary_large_image' },
  };
}

function cleanArticle(body: string) {
  // Substack stores gallery images in metadata on an otherwise empty div.
  const expanded = body.replace(
    /<div class="image-gallery-embed" data-attrs="([^"]*)"[^>]*><\/div>/g,
    (_, attrs: string) => {
      // staticGalleryImage is a composite of the photos, not another slide.
      let images;
      try {
        images = JSON.parse(decodeHTMLStrict(attrs))?.gallery?.images;
      } catch {
        return '';
      }
      if (!Array.isArray(images)) return '';

      const photos = images.map(image => image?.src).filter(src =>
        typeof src === 'string' &&
        /^https:\/\/substack-post-media\.s3\.amazonaws\.com\/public\/images\/[\w.-]+$/.test(src)
      );
      if (!photos.length) return '';
      return `<div class="gallery">${photos.map(src => `<img src="${src}" alt="">`).join('')}</div>`;
    },
  );
  return sanitizeHtml(expanded, {
    allowedClasses: { div: ['gallery', 'subscription-widget-wrap-editor'] },
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'iframe'],
    allowedAttributes: {
      a: ['href', 'title'],
      img: ['src', 'alt', 'loading', 'width', 'height'],
      iframe: ['src', 'loading', 'title'],
      ol: ['start'],
    },
    allowedIframeHostnames: ['open.spotify.com'],
    allowIframeRelativeUrls: false,
    allowedSchemes: ['https', 'http', 'mailto'],
    allowProtocolRelative: false,
    transformTags: {
      img: sanitizeHtml.simpleTransform('img', { loading: 'lazy' }),
      iframe: sanitizeHtml.simpleTransform('iframe', { loading: 'lazy', title: 'Spotify player' }),
    },
    exclusiveFilter: frame =>
      frame.attribs.class === 'subscription-widget-wrap-editor' ||
      (frame.tag === 'iframe' && !frame.attribs.src),
  });
}

export default async function Article(props: Props) {
  const post = await findPost(props);
  return (
    <main className="relative mx-auto max-w-3xl px-6 py-10 sm:px-12 sm:py-16">
      <Link
        href="/writing"
        aria-label="Back to writing"
        className="absolute left-3 -mt-3 grid size-11 place-items-center text-gray-400 hover:text-white sm:left-0 md:-left-2"
      >
        <ArrowLeftIcon className="size-5" />
      </Link>
      {post ? (
        <article>
          <time dateTime={post.date} className="block pl-8 text-xs leading-5 font-mono uppercase text-gray-400 sm:pl-0">
            {formatDate(post.date)}
          </time>
          <h1 className="mt-4 text-4xl sm:text-6xl tracking-tight text-balance">{post.title}</h1>
          <p className="mt-4 text-xl text-gray-400">{post.subtitle}</p>
          <div className={styles.body} dangerouslySetInnerHTML={{ __html: cleanArticle(post.body) }} />
          <a className="text-gray-400 hover:text-white" href={post.url}>read on substack ↗</a>
        </article>
      ) : (
        <p className="pl-8 sm:pl-0">couldn’t load this post. <a className="underline" href={publication}>visit substack ↗</a></p>
      )}
    </main>
  );
}
