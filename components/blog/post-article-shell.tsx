"use client";

import { ReadingProgress } from "@/components/blog/reading-progress";
import { TableOfContents } from "@/components/blog/table-of-contents";
import type { MarkdownHeading } from "@/lib/markdown-headings";

type PostArticleShellProps = {
  headings: MarkdownHeading[];
  children: React.ReactNode;
};

export function PostArticleShell({
  headings,
  children,
}: PostArticleShellProps) {
  return (
    <>
      <ReadingProgress />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="min-w-0">{children}</div>
        {headings.length ? (
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents headings={headings} />
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
