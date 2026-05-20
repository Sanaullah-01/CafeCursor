const RECENT_SEARCHES_KEY = "blog-recent-searches";
const BOOKMARKS_KEY = "blog-bookmarks";
const RECENTLY_VIEWED_KEY = "blog-recently-viewed";

const MAX_RECENT_SEARCHES = 8;
const MAX_RECENTLY_VIEWED = 6;

export type StoredPostRef = {
  slug: string;
  title: string;
  viewedAt: number;
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getRecentSearches(): string[] {
  if (typeof window === "undefined") return [];
  return safeParse<string[]>(
    localStorage.getItem(RECENT_SEARCHES_KEY),
    []
  ).filter((s) => typeof s === "string" && s.trim().length > 0);
}

export function addRecentSearch(query: string) {
  if (typeof window === "undefined") return;
  const trimmed = query.trim();
  if (!trimmed) return;

  const next = [
    trimmed,
    ...getRecentSearches().filter(
      (s) => s.toLowerCase() !== trimmed.toLowerCase()
    ),
  ].slice(0, MAX_RECENT_SEARCHES);

  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
}

export function clearRecentSearches() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(RECENT_SEARCHES_KEY);
}

export function getBookmarks(): string[] {
  if (typeof window === "undefined") return [];
  return safeParse<string[]>(localStorage.getItem(BOOKMARKS_KEY), []);
}

export function isBookmarked(slug: string): boolean {
  return getBookmarks().includes(slug);
}

export function toggleBookmark(slug: string): boolean {
  if (typeof window === "undefined") return false;
  const set = new Set(getBookmarks());
  if (set.has(slug)) {
    set.delete(slug);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(Array.from(set)));
    return false;
  }
  set.add(slug);
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(Array.from(set)));
  return true;
}

export function getRecentlyViewed(): StoredPostRef[] {
  if (typeof window === "undefined") return [];
  return safeParse<StoredPostRef[]>(
    localStorage.getItem(RECENTLY_VIEWED_KEY),
    []
  ).filter((p) => p.slug && p.title);
}

export function addRecentlyViewed(post: { slug: string; title: string }) {
  if (typeof window === "undefined") return;

  const next = [
    { slug: post.slug, title: post.title, viewedAt: Date.now() },
    ...getRecentlyViewed().filter((p) => p.slug !== post.slug),
  ].slice(0, MAX_RECENTLY_VIEWED);

  localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
}
