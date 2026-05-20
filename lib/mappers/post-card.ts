import type { PostCardData } from "@/components/blog/post-card";

type PostWithRelations = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  readingTime: number | null;
  featured: boolean;
  publishedAt: Date | null;
  category: { name: string } | null;
  tags: { tag: { name: string } }[];
};

export function toPostCardData(post: PostWithRelations): PostCardData {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? "",
    category: post.category?.name,
    tags: post.tags.map((pt) => pt.tag.name),
    readingTime: post.readingTime ?? undefined,
    publishedAt: post.publishedAt
      ? post.publishedAt.toISOString().slice(0, 10)
      : undefined,
    featured: post.featured,
  };
}
