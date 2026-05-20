/**
 * Hostnames safe to pass to `next/image` (must match `next.config` `images.remotePatterns`).
 */
export function isNextImageOptimizableUrl(src: string): boolean {
  try {
    const u = new URL(src);
    return u.protocol === "https:" && u.hostname === "res.cloudinary.com";
  } catch {
    return false;
  }
}
