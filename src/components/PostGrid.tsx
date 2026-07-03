import PostCard from './PostCard';
import type { PostMeta } from '@/lib/posts';

// Responsive block layout: 1 column on mobile, 2 on tablet+.
export default function PostGrid({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return <p className="text-muted">글이 없습니다.</p>;
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {posts.map((p) => (
        <PostCard key={p.slug} post={p} />
      ))}
    </div>
  );
}
