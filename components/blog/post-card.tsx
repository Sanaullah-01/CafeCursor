"use client";

import { memo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { HighlightText } from "@/components/ui/highlight-text";

export type PostCardData = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category?: string;
  tags?: string[];
  readingTime?: number;
  publishedAt?: string;
  featured?: boolean;
};

type PostCardProps = {
  post: PostCardData;
  searchQuery?: string;
};

function PostCardComponent({ post, searchQuery }: PostCardProps) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.16 }}
      className="group rounded-xl border border-border bg-card p-5"
    >
      <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
        {post.category ? <span>{post.category}</span> : null}
        {post.readingTime ? (
          <>
            <span aria-hidden>•</span>
            <span>{post.readingTime} min read</span>
          </>
        ) : null}
        {post.publishedAt ? (
          <>
            <span aria-hidden>•</span>
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
          </>
        ) : null}
      </div>

      <Link
        href={`/blog/${post.slug}`}
        className="block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <h3 className="text-lg font-semibold leading-tight transition-colors group-hover:text-brand-purple">
          <HighlightText text={post.title} query={searchQuery} />
        </h3>
      </Link>

      <p className="mt-2 text-sm text-muted-foreground">
        <HighlightText text={post.excerpt} query={searchQuery} />
      </p>

      {post.tags?.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-2.5 py-1 text-xs text-brand-cyan"
            >
              #{tag}
            </span>
          ))}
        </div>
      ) : null}
    </motion.article>
  );
}

export const PostCard = memo(PostCardComponent);
