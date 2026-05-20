import Link from "next/link";
import { notFound } from "next/navigation";

import { Footer } from "@/components/blog/footer";
import { Header } from "@/components/blog/header";
import { PostGrid } from "@/components/blog/post-grid";
import { getTagWithPosts } from "@/lib/data/posts";

export const dynamic = "force-dynamic";

type TagPageProps = {
  params: { slug: string };
};

export default async function TagPage({ params }: TagPageProps) {
  const result = await getTagWithPosts(params.slug);

  if (!result) {
    notFound();
  }

  const { tag, posts } = result;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-12">
        <Link href="/blog" className="text-sm text-brand-cyan hover:underline">
          ← Back to blog
        </Link>
        <div className="mt-6 border-b border-border pb-8">
          <p className="text-sm text-muted-foreground">Tag</p>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            #{tag.name}
          </h1>
        </div>

        <div className="py-10">
          {posts.length ? (
            <PostGrid posts={posts} />
          ) : (
            <p className="rounded-xl border border-border bg-card p-8 text-muted-foreground">
              No published posts with this tag yet.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
