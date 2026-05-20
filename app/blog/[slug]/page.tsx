import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BookmarkButton } from "@/components/blog/bookmark-button";
import { Footer } from "@/components/blog/footer";
import { Header } from "@/components/blog/header";
import { MarkdownBody } from "@/components/blog/markdown-body";
import { PostArticleShell } from "@/components/blog/post-article-shell";
import { PostComments } from "@/components/blog/post-comments";
import { PostGrid } from "@/components/blog/post-grid";
import { PostViewTracker } from "@/components/blog/post-view-tracker";
import { RecentlyViewed } from "@/components/blog/recently-viewed";
import { ShareButtons } from "@/components/blog/share-buttons";
import { ArticleJsonLd } from "@/components/seo/article-json-ld";
import { auth } from "@/lib/auth";
import { isNextImageOptimizableUrl } from "@/lib/cloudinary";
import {
  getPostBySlug,
  getRelatedPosts,
  incrementPostViews,
} from "@/lib/data/posts";
import { extractMarkdownHeadings } from "@/lib/markdown-headings";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

type BlogPostPageProps = {
  params: { slug: string };
};

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  const site = getSiteUrl();

  if (!post) {
    return { title: "Post not found" };
  }

  const canonical = `${site}/blog/${post.slug}`;
  const description = post.excerpt ?? undefined;

  const ogImages = post.coverImage
    ? [{ url: post.coverImage }]
    : [{ url: `${site}/opengraph-image` }];

  return {
    title: post.title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url: canonical,
      images: ogImages,
      publishedTime: post.publishedAt?.toISOString() ?? post.createdAt.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: ogImages.map((i) => i.url.toString()),
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  await incrementPostViews(post.id);

  const session = await auth();
  const headings = extractMarkdownHeadings(post.content);

  const related = await getRelatedPosts({
    postId: post.id,
    categoryId: post.categoryId,
    limit: 3,
  });

  const tagNames = post.tags.map((pt) => pt.tag.name);
  const publishedLabel = post.publishedAt
    ? post.publishedAt.toISOString().slice(0, 10)
    : post.createdAt.toISOString().slice(0, 10);

  const shareUrl = `${getSiteUrl()}/blog/${post.slug}`;
  const useNextImage =
    !!post.coverImage && isNextImageOptimizableUrl(post.coverImage);

  return (
    <>
      <ArticleJsonLd
        title={post.title}
        description={post.excerpt}
        url={shareUrl}
        datePublished={
          post.publishedAt?.toISOString() ?? post.createdAt.toISOString()
        }
        dateModified={post.updatedAt.toISOString()}
        imageUrl={post.coverImage}
        authorName={post.author?.name}
      />
      <PostViewTracker slug={post.slug} title={post.title} />
      <Header />
      <PostArticleShell headings={headings}>
        <article>
          <Link
            href="/blog"
            className="text-sm text-brand-cyan hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            ← Back to blog
          </Link>

          <header className="mt-6 space-y-4 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            {post.category ? (
              <Link
                href={`/categories/${post.category.slug}`}
                className="rounded-full border border-brand-purple/30 px-2 py-0.5 text-brand-purple hover:bg-brand-purple/10"
              >
                {post.category.name}
              </Link>
            ) : null}
            <span>{publishedLabel}</span>
            {post.readingTime ? (
              <span>{post.readingTime} min read</span>
            ) : null}
            <span>{post.viewCount + 1} views</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            {post.title}
          </h1>

          {post.excerpt ? (
            <p className="text-lg text-muted-foreground">{post.excerpt}</p>
          ) : null}

          {tagNames.length ? (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((pt) => (
                <Link
                  key={pt.tagId}
                  href={`/tags/${pt.tag.slug}`}
                  className="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-2.5 py-1 text-xs text-brand-cyan hover:bg-brand-cyan/15"
                >
                  #{pt.tag.name}
                </Link>
              ))}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-2">
            <ShareButtons url={shareUrl} title={post.title} />
            <BookmarkButton slug={post.slug} title={post.title} />
          </div>
        </header>

        {post.coverImage ? (
          useNextImage ? (
            <div className="relative mt-8 aspect-[21/9] max-h-[420px] w-full overflow-hidden rounded-xl border border-border">
              <Image
                src={post.coverImage}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
              />
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.coverImage}
              alt=""
              className="mt-8 max-h-[420px] w-full rounded-xl border border-border object-cover"
            />
          )
        ) : null}

          <div className="py-10">
            <MarkdownBody content={post.content} />
          </div>
        </article>
      </PostArticleShell>

      <div className="mx-auto max-w-3xl px-4 pb-8">
        <RecentlyViewed excludeSlug={post.slug} />
      </div>

      <PostComments
        postId={post.id}
        isAuthenticated={!!session?.user}
        userName={session?.user?.name}
      />

      {related.length ? (
        <section className="border-t border-border bg-card/30 py-12">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-6 text-xl font-semibold">Related posts</h2>
            <PostGrid posts={related} />
          </div>
        </section>
      ) : null}

      <Footer />
    </>
  );
}
