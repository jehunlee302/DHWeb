import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

// Content source: markdown files in /content/posts, read at build time.
const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');

export type PostMeta = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
};

export type Post = PostMeta & { html: string };

function read(slug: string) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, `${slug}.md`), 'utf8');
  return matter(raw);
}

function toMeta(slug: string, data: Record<string, unknown>): PostMeta {
  return {
    slug,
    title: String(data.title ?? slug),
    category: String(data.category ?? 'Uncategorized'),
    date: String(data.date ?? ''),
    excerpt: String(data.excerpt ?? ''),
  };
}

export function getAllPosts(): PostMeta[] {
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'));
  return files
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const { data } = read(slug);
      return toMeta(slug, data);
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post {
  const { data, content } = read(slug);
  return {
    ...toMeta(slug, data),
    html: marked.parse(content, { async: false }) as string,
  };
}

export function getCategories(): string[] {
  return [...new Set(getAllPosts().map((p) => p.category))];
}
