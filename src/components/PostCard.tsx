import Link from 'next/link';
import type { PostMeta } from '@/lib/posts';

// Content block: one card per post. The core repeatable layout unit.
export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/posts/${post.slug}/`}
      className="group block rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent"
    >
      <span className="inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
        {post.category}
      </span>
      <h2 className="mt-3 text-lg font-semibold leading-snug group-hover:text-accent">
        {post.title}
      </h2>
      <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
      <time className="mt-3 block text-xs text-muted">{post.date}</time>
    </Link>
  );
}
