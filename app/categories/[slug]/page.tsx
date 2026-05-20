import Link from "next/link";
import { notFound } from "next/navigation";

import { Footer } from "@/components/blog/footer";
import { Header } from "@/components/blog/header";
import { PostGrid } from "@/components/blog/post-grid";
import { getPostsByCategorySlug } from "@/lib/data/posts";

export const dynamic = "force-dynamic";

type CategoryPageProps = {
  params: { slug: string };
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const result = await getPostsByCategorySlug(params.slug);

  if (!result) {
    notFound();
  }

  const { category, posts } = result;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-12">
        <Link href="/categories" className="text-sm text-brand-cyan hover:underline">
          ← All categories
        </Link>
        <div className="mt-6 border-b border-border pb-8">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            {category.name}
          </h1>
          {category.description ? (
            <p className="mt-3 max-w-2xl text-muted-foreground">
              {category.description}
            </p>
          ) : null}
        </div>

        <div className="py-10">
          {posts.length ? (
            <PostGrid posts={posts} />
          ) : (
            <p className="rounded-xl border border-border bg-card p-8 text-muted-foreground">
              No published posts in this category yet.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
