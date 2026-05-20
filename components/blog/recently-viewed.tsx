"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { History } from "lucide-react";

import { getRecentlyViewed, type StoredPostRef } from "@/lib/client-storage";

export function RecentlyViewed({ excludeSlug }: { excludeSlug?: string }) {
  const [items, setItems] = useState<StoredPostRef[]>([]);

  useEffect(() => {
    setItems(
      getRecentlyViewed().filter((p) => p.slug !== excludeSlug)
    );
  }, [excludeSlug]);

  if (!items.length) return null;

  return (
    <aside
      aria-label="Recently viewed posts"
      className="rounded-xl border border-border bg-card p-4"
    >
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
        <History className="h-4 w-4 text-brand-cyan" aria-hidden />
        Recently viewed
      </h2>
      <ul className="space-y-2 text-sm">
        {items.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="text-muted-foreground transition-colors hover:text-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
