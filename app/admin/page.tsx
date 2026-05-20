import Link from "next/link";
import { Suspense } from "react";

import { AdminToastHandler } from "@/components/admin/admin-toast-handler";
import { DashboardCharts } from "@/components/admin/dashboard-charts";
import { EmptyState } from "@/components/ui/empty-state";
import { getAdminChartSeries } from "@/lib/data/admin-analytics";
import {
  getAdminPosts,
  getAdminStats,
} from "@/lib/data/posts";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [stats, posts, charts] = await Promise.all([
    getAdminStats(),
    getAdminPosts(),
    getAdminChartSeries(6),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      <Suspense fallback={null}>
        <AdminToastHandler />
      </Suspense>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Overview of content and engagement.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="Summary stats">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total posts</p>
          <p className="mt-2 text-2xl font-semibold">{stats.posts}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total views</p>
          <p className="mt-2 text-2xl font-semibold">{stats.views}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Comments</p>
          <p className="mt-2 text-2xl font-semibold">{stats.comments}</p>
        </div>
      </section>

      <DashboardCharts
        postsCreated={charts.postsCreated}
        views={charts.views}
        comments={charts.comments}
      />

      <section className="rounded-xl border border-border">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 className="font-semibold">Posts</h2>
          <Link
            href="/admin/posts/new"
            className="text-sm text-brand-cyan hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            Create new
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-muted/40 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium" scope="col">
                  Title
                </th>
                <th className="px-4 py-3 font-medium" scope="col">
                  Status
                </th>
                <th className="px-4 py-3 font-medium" scope="col">
                  Category
                </th>
                <th className="px-4 py-3 font-medium" scope="col">
                  Views
                </th>
                <th className="px-4 py-3 font-medium" scope="col">
                  Updated
                </th>
                <th className="px-4 py-3 font-medium" scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-border/80">
                  <td className="px-4 py-3 font-medium">{post.title}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {post.published ? (
                      <span className="text-brand-cyan">Published</span>
                    ) : (
                      <span>Draft</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {post.category?.name ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {post.viewCount}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {post.updatedAt.toISOString().slice(0, 10)}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/posts/${post.id}/edit`}
                      className="text-brand-cyan hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!posts.length ? (
          <div className="p-6">
            <EmptyState
              title="No posts yet"
              description="Create your first post to get started."
              action={
                <Link
                  href="/admin/posts/new"
                  className="text-sm font-medium text-brand-cyan hover:underline"
                >
                  Create post
                </Link>
              }
            />
          </div>
        ) : null}
      </section>
    </div>
  );
}
