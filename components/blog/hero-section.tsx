"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type HeroSectionProps = {
  title: string;
  description: string;
};

export function HeroSection({ title, description }: HeroSectionProps) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 inline-flex rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 text-xs font-medium text-brand-cyan">
            Modern Full-Stack Blog Platform
          </p>
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground md:text-base">
            {description}
          </p>

          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              href="/blog"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/85"
            >
              Explore Posts
            </Link>
            <Link
              href="/signup"
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
            >
              Start Writing
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
