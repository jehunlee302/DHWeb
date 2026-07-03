import type { Metadata } from 'next';
import Link from 'next/link';
import TopNav from '@/components/TopNav';
import { getAllPosts, getPost, getCategories } from '@/lib/posts';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  const categories = getCategories();
  return (
    <>
      <TopNav categories={categories} />
      <main className="mx-auto max-w-content px-4 py-8">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← 목록으로
        </Link>
        <article className="mt-4">
          <span className="text-xs font-medium text-accent">{post.category}</span>
          <h1 className="mt-2 text-3xl font-bold leading-tight">{post.title}</h1>
          <time className="mt-2 block text-sm text-muted">{post.date}</time>
          <div
            className="prose-basic mt-8"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        </article>
      </main>
    </>
  );
}
