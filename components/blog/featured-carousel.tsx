"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import type { PostCardData } from "@/components/blog/post-card";
import { Button } from "@/components/ui/button";

type FeaturedCarouselProps = {
  posts: PostCardData[];
};

export function FeaturedCarousel({ posts }: FeaturedCarouselProps) {
  const [index, setIndex] = useState(0);

  if (!posts.length) return null;

  const active = posts[index % posts.length];

  const prev = () =>
    setIndex((i) => (i - 1 + posts.length) % posts.length);
  const next = () => setIndex((i) => (i + 1) % posts.length);

  return (
    <section className="border-b border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
            Featured
          </h2>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous featured post"
              onClick={prev}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next featured post"
              onClick={next}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-border bg-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22 }}
              className="grid gap-8 p-6 md:grid-cols-[1.2fr_1fr] md:p-10"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  {active.category ? (
                    <span className="rounded-full border border-brand-purple/30 px-2 py-0.5 text-brand-purple">
                      {active.category}
                    </span>
                  ) : null}
                  {active.readingTime ? (
                    <span>{active.readingTime} min read</span>
                  ) : null}
                </div>
                <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                  {active.title}
                </h3>
                <p className="text-sm text-muted-foreground md:text-base">
                  {active.excerpt}
                </p>
                <Link
                  href={`/blog/${active.slug}`}
                  className="inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/85"
                >
                  Read article
                </Link>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-border bg-background/60 p-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  In this issue
                </p>
                <ul className="mt-4 space-y-2">
                  {posts.map((post, idx) => (
                    <li key={post.id}>
                      <button
                        type="button"
                        onClick={() => setIndex(idx)}
                        className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${
                          idx === index % posts.length
                            ? "bg-brand-purple/15 text-foreground"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        {post.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
