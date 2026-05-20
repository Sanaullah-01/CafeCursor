"use client";

import type { MarkdownHeading } from "@/lib/markdown-headings";
import { cn } from "@/lib/utils";

type TableOfContentsProps = {
  headings: MarkdownHeading[];
};

export function TableOfContents({ headings }: TableOfContentsProps) {
  if (!headings.length) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-xl border border-border bg-card p-4"
    >
      <h2 className="mb-3 text-sm font-semibold">On this page</h2>
      <ul className="space-y-2 text-sm">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={cn(
              heading.level === 3 && "pl-3"
            )}
          >
            <a
              href={`#${heading.id}`}
              className="text-muted-foreground transition-colors hover:text-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
