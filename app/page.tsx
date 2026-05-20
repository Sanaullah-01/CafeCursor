import { FeaturedCarousel } from "@/components/blog/featured-carousel";
import { Footer } from "@/components/blog/footer";
import { Header } from "@/components/blog/header";
import { HeroSection } from "@/components/blog/hero-section";
import { NewsletterSignup } from "@/components/blog/newsletter-signup";
import { PostGrid } from "@/components/blog/post-grid";
import { Sidebar } from "@/components/blog/sidebar";
import {
  getAllCategories,
  getFeaturedPosts,
  getPopularTags,
  getRecentPosts,
} from "@/lib/data/posts";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featured, categories, popularTags] = await Promise.all([
    getFeaturedPosts(5),
    getAllCategories(),
    getPopularTags(12),
  ]);

  const featuredIds = featured.map((p) => p.id);
  const recent = await getRecentPosts({
    take: 9,
    excludeIds: featuredIds,
  });

  const gridPosts =
    recent.length > 0 ? recent : featured.slice(0, Math.min(9, featured.length));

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
      <HeroSection
        title="Ideas worth shipping."
        description="Deep dives on building fast, readable products — from Neon + Prisma data layers to polished Next.js UX."
      />
      <FeaturedCarousel posts={featured} />

      <div
        id="main-content"
        className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_280px]"
      >
        <div className="space-y-12">
          <section>
            <h2 className="mb-6 text-xl font-semibold tracking-tight md:text-2xl">
              Latest articles
            </h2>
            {gridPosts.length ? (
              <PostGrid posts={gridPosts} />
            ) : (
              <p className="rounded-xl border border-border bg-card p-8 text-muted-foreground">
                No published posts yet. Create one from the admin dashboard.
              </p>
            )}
          </section>

          <NewsletterSignup />
        </div>

        <Sidebar categories={sidebarCategories} tags={sidebarTags} />
      </div>

      <Footer />
    </>
  );
}
