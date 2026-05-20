/**
 * Escape special regex characters in a search string.
 */
export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Split text into segments for highlighting a case-insensitive query.
 */
export function splitByHighlight(
  text: string,
  query: string
): { text: string; match: boolean }[] {
  const trimmed = query.trim();
  if (!trimmed) {
    return [{ text, match: false }];
  }

  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, "gi");
  const parts = text.split(regex).filter((part) => part.length > 0);

  return parts.map((part) => ({
    text: part,
    match: part.toLowerCase() === trimmed.toLowerCase(),
  }));
}
