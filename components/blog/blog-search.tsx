"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Clock, Search, X } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  addRecentSearch,
  clearRecentSearches,
  getRecentSearches,
} from "@/lib/client-storage";

type BlogSearchProps = {
  initialSearch?: string;
};

export function BlogSearch({ initialSearch = "" }: BlogSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialSearch);
  const [recent, setRecent] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const debounced = useDebouncedValue(query, 400);

  useEffect(() => {
    setRecent(getRecentSearches());
  }, []);

  useEffect(() => {
    setQuery(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    const trimmed = debounced.trim();
    if (trimmed === initialSearch.trim()) return;

    const params = new URLSearchParams();
    if (trimmed) params.set("q", trimmed);
    const href = params.toString() ? `/blog?${params}` : "/blog";
    startTransition(() => {
      router.push(href);
      router.refresh();
    });
  }, [debounced, initialSearch, router]);

  function applySearch(term: string) {
    setQuery(term);
    if (term.trim()) addRecentSearch(term.trim());
    setRecent(getRecentSearches());
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) addRecentSearch(trimmed);
    setRecent(getRecentSearches());
    const params = new URLSearchParams();
    if (trimmed) params.set("q", trimmed);
    router.push(params.toString() ? `/blog?${params}` : "/blog");
    router.refresh();
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="mb-3 text-sm font-semibold">Search</h3>
      <form onSubmit={handleSubmit} className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"
          aria-hidden
        />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts..."
          className="pr-9 pl-9"
          aria-label="Search posts"
        />
        {isPending ? (
          <span className="absolute right-3 top-2.5">
            <LoadingSpinner className="h-4 w-4" label="Searching" />
          </span>
        ) : query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              router.push("/blog");
              router.refresh();
            }}
            className="absolute right-2 top-1.5 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </form>

      {recent.length ? (
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Clock className="h-3 w-3" aria-hidden />
              Recent searches
            </span>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => {
                clearRecentSearches();
                setRecent([]);
              }}
              className="h-auto px-1 text-xs"
            >
              Clear
            </Button>
          </div>
          <ul className="flex flex-wrap gap-2">
            {recent.map((term) => (
              <li key={term}>
                <button
                  type="button"
                  onClick={() => applySearch(term)}
                  className="rounded-full border border-border bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-brand-cyan/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {term}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
