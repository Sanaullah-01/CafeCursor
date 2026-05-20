import Link from "next/link";
import { FolderOpen } from "lucide-react";

import { Footer } from "@/components/blog/footer";
import { Header } from "@/components/blog/header";
import { EmptyState } from "@/components/ui/empty-state";
import { getAllCategories } from "@/lib/data/posts";

export const dynamic = "force-dynamic";

export default async function CategoriesIndexPage() {
  const categories = await getAllCategories();

  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Categories
        </h1>
        <p className="mt-2 text-muted-foreground">
          Explore posts grouped by topic.
        </p>

        <ul className="mt-10 space-y-3">
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/categories/${category.slug}`}
                className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-brand-purple/40 hover:bg-muted"
              >
                <span className="font-medium">{category.name}</span>
                <span className="text-sm text-muted-foreground">
                  {category._count.posts} posts
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {!categories.length ? (
          <div className="mt-8">
            <EmptyState
              icon={FolderOpen}
              title="No categories yet"
              description="Categories will appear once posts are assigned to them."
              action={
                <Link
                  href="/blog"
                  className="text-sm font-medium text-brand-cyan hover:underline"
                >
                  Browse blog
                </Link>
              }
            />
          </div>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
