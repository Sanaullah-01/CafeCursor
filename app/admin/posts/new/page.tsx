import { listCategoriesForSelect } from "@/lib/data/posts";
import { PostForm } from "@/components/admin/post-form";

export const dynamic = "force-dynamic";

export default async function NewPostPage() {
  const categories = await listCategoriesForSelect();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight">New post</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Write in Markdown. Toggle published when you&apos;re ready to go live.
      </p>
      <div className="mt-8">
        <PostForm categories={categories} />
      </div>
    </div>
  );
}
