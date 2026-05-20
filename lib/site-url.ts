/**
 * Canonical site URL for metadata, OG, sitemap, and redirects.
 * Prefer NEXT_PUBLIC_SITE_URL in production so links match your custom domain.
 */
export function getSiteUrl() {
  const fromPublic = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (fromPublic) return fromPublic;

  const fromAuth = process.env.AUTH_URL?.trim().replace(/\/$/, "");
  if (fromAuth) return fromAuth;

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/^https?:\/\//, "")}`;
  }

  return "http://localhost:3000";
}
