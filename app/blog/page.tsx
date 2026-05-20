import Link from "next/link";
import { FileQuestion, SearchX } from "lucide-react";

import { Footer } from "@/components/blog/footer";
import { Header } from "@/components/blog/header";
import { PostGrid } from "@/components/blog/post-grid";
import { Sidebar } from "@/components/blog/sidebar";
import { EmptyState } from "@/components/ui/empty-state";
import {
  getAllCategories,
  getPopularTags,
  getPublishedPostsPaginated,
} from "@/lib/data/posts";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 9;

type BlogPageProps = {
  searchParams: { q?: string; page?: string };
};

function buildBlogHref(params: { q?: string; page?: number }) {
  const search = new URLSearchParams();
  if (params.q?.trim()) search.set("q", params.q.trim());
  if (params.page && params.page > 1) search.set("page", String(params.page));
  const qs = search.toString();
  return qs ? `/blog?${qs}` : "/blog";
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const q = searchParams.q ?? "";
  const page = Math.max(1, Number(searchParams.page) || 1);

  const [{ posts, totalPages, total }, categories, popularTags] =
    await Promise.all([
      getPublishedPostsPaginated({ page, pageSize: PAGE_SIZE, query: q }),
      getAllCategories(),
      getPopularTags(12),
    ]);

  const sidebarCategories = categories.map((c) => ({
    name: c.name,
    slug: c.slug,
  }));
  const sidebarTags = popularTags.map((t) => ({
    name: t.name,
    slug: t.slug,
  }));

  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Blog</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Browse published articles
            {q.trim() ? ` matching “${q.trim()}”.` : "."}{" "}
            <span className="text-foreground">{total}</span> result
            {total === 1 ? "" : "s"}.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="space-y-8">
            {posts.length ? (
              <PostGrid posts={posts} searchQuery={q.trim() || undefined} />
            ) : q.trim() ? (
              <EmptyState
                icon={SearchX}
                title="No search results"
                description={`Nothing matched “${q.trim()}”. Try different keywords or browse all posts.`}
                action={
                  <Link
                    href="/blog"
                    className="text-sm font-medium text-brand-cyan hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    Clear search
                  </Link>
                }
              />
            ) : (
              <EmptyState
                icon={FileQuestion}
                title="No posts yet"
                description="Published articles will appear here once they are live."
              />
            )}

            {totalPages > 1 ? (
              <nav className="flex items-center justify-between border-t border-border pt-6 text-sm">
                <Link
                  href={buildBlogHref({
                    q,
                    page: page > 1 ? page - 1 : 1,
                  })}
                  className={
                    page <= 1
                      ? "pointer-events-none text-muted-foreground/40"
                      : "text-brand-cyan hover:underline"
                  }
                  aria-disabled={page <= 1}
                >
                  Previous
                </Link>
                <span className="text-muted-foreground">
                  Page {page} of {totalPages}
                </span>
                <Link
                  href={buildBlogHref({
                    q,
                    page: page < totalPages ? page + 1 : totalPages,
                  })}
                  className={
                    page >= totalPages
                      ? "pointer-events-none text-muted-foreground/40"
                      : "text-brand-cyan hover:underline"
                  }
                  aria-disabled={page >= totalPages}
                >
                  Next
                </Link>
              </nav>
            ) : null}
          </div>

          <Sidebar
            categories={sidebarCategories}
            tags={sidebarTags}
            initialSearch={q}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
