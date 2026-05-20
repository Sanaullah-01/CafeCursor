import Link from "next/link";

import { BlogSearch } from "@/components/blog/blog-search";

export type SidebarCategory = { name: string; slug: string };
export type SidebarTag = { name: string; slug: string };

type SidebarProps = {
  categories?: SidebarCategory[];
  tags?: SidebarTag[];
  initialSearch?: string;
};

export function Sidebar({
  categories = [],
  tags = [],
  initialSearch = "",
}: SidebarProps) {
  return (
    <aside className="space-y-6" aria-label="Blog sidebar">
      <BlogSearch initialSearch={initialSearch} />

      <div className="rounded-xl border border-border bg-card p-4">
        <h3 className="mb-3 text-sm font-semibold">Categories</h3>
        {categories.length ? (
          <ul className="space-y-2 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/categories/${category.slug}`}
                  className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No categories yet.</p>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card p-4">
        <h3 className="mb-3 text-sm font-semibold">Tags</h3>
        {tags.length ? (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link
                key={tag.slug}
                href={`/tags/${tag.slug}`}
                className="rounded-full border border-brand-purple/30 bg-brand-purple/10 px-2.5 py-1 text-xs text-brand-purple transition-colors hover:border-brand-cyan/40 hover:bg-brand-cyan/10 hover:text-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No tags yet.</p>
        )}
      </div>
    </aside>
  );
}
