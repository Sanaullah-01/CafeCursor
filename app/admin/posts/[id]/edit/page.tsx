import Link from "next/link";
import { notFound } from "next/navigation";

import { DeletePostButton } from "@/components/admin/delete-post-button";
import { PostForm } from "@/components/admin/post-form";
import {
  getPostForAdmin,
  listCategoriesForSelect,
} from "@/lib/data/posts";

export const dynamic = "force-dynamic";

type EditPostPageProps = {
  params: { id: string };
};

export default async function EditPostPage({ params }: EditPostPageProps) {
  const [post, categories] = await Promise.all([
    getPostForAdmin(params.id),
    listCategoriesForSelect(),
  ]);

  if (!post) {
    notFound();
  }

  const tagsString = post.tags.map((pt) => pt.tag.name).join(", ");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/admin"
            className="text-sm text-brand-cyan hover:underline"
          >
            ← Dashboard
          </Link>
          <h1 className="mt-4 text-2xl font-bold tracking-tight">Edit post</h1>
          <p className="mt-2 text-sm text-muted-foreground">{post.title}</p>
        </div>
        <DeletePostButton postId={post.id} />
      </div>

      <div className="mt-8">
        <PostForm
          postId={post.id}
          categories={categories}
          defaultValues={{
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt ?? "",
            content: post.content,
            coverImage: post.coverImage ?? "",
            categoryId: post.categoryId ?? "",
            tags: tagsString,
            featured: post.featured,
            published: post.published,
          }}
        />
      </div>
    </div>
  );
}
