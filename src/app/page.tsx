import TopNav from '@/components/TopNav';
import PostGrid from '@/components/PostGrid';
import { getAllPosts, getCategories } from '@/lib/posts';

export default function Home() {
  const posts = getAllPosts();
  const categories = getCategories();
  return (
    <>
      <TopNav categories={categories} />
      <main className="mx-auto max-w-content px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold">전체 글</h1>
        <PostGrid posts={posts} />
      </main>
    </>
  );
}
