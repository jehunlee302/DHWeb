import { notFound } from 'next/navigation';
import TopNav from '@/components/TopNav';
import PostGrid from '@/components/PostGrid';
import { getAllPosts, getCategories } from '@/lib/posts';
import { slugify } from '@/lib/slug';

export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: slugify(c) }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categories = getCategories();
  const category = categories.find((c) => slugify(c) === slug);
  if (!category) notFound();

  const posts = getAllPosts().filter((p) => p.category === category);
  return (
    <>
      <TopNav categories={categories} />
      <main className="mx-auto max-w-content px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold">{category}</h1>
        <PostGrid posts={posts} />
      </main>
    </>
  );
}
