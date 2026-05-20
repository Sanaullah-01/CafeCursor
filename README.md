This is a [Next.js](https://nextjs.org) full-stack blog: App Router, Prisma + PostgreSQL, Auth.js, Cloudinary uploads, and a React admin dashboard.

## Getting started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and fill variables. See **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** for Vercel production env, analytics, SEO routes, and a **Cloudinary production checklist**.

## Analytics and SEO

- **Vercel Analytics:** `@vercel/analytics` in `app/layout.tsx` — enable Analytics in the Vercel project dashboard.
- **Google Analytics (optional):** set `NEXT_PUBLIC_GA_ID` in `.env` / Vercel.
- **Canonical / OG URLs:** set `NEXT_PUBLIC_SITE_URL` in production (falls back to `AUTH_URL`, then `VERCEL_URL`).
- **Sitemap / robots:** `app/sitemap.ts` and `app/robots.ts` (built at `/sitemap.xml` and `/robots.txt`).
- **Default OG image:** `app/opengraph-image.tsx`.

## API routes (Phase 5)

Admin mutations use the **logged-in session cookie** from Auth.js (same browser session as the dashboard). For `POST`/`PATCH`/`DELETE`, call the API from the browser or send the `Cookie` header from an authenticated client.

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/posts` | List posts. Query: `page`, `limit`, `q`, `scope=public` (default) or `scope=admin` (all posts, admin only). |
| `POST` | `/api/posts` | Create post (admin). JSON body matches post fields (`title`, `content`, `featured`, `published`, `tags` string or array, etc.). |
| `GET` | `/api/posts/[id]` | Single post by id (published, or draft if admin). |
| `PATCH` | `/api/posts/[id]` | Update post (admin). |
| `DELETE` | `/api/posts/[id]` | Delete post (admin). |
| `GET` | `/api/posts/[id]/comments` | Approved comments (`?pending=1` + admin lists all for moderation). |
| `POST` | `/api/posts/[id]/comments` | Add comment. Guests must send `authorName` + `authorEmail`. |
| `PATCH` | `/api/comments/[commentId]` | Set `{"approved": boolean}` (admin). |
| `DELETE` | `/api/comments/[commentId]` | Delete comment (admin). |
| `POST` | `/api/upload` | Multipart field `file` (image, max 5MB). Returns `{ url }` (HTTPS Cloudinary URL). Requires Cloudinary env vars. |

## Deploy on Vercel

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for environment variables and verification steps.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to load [Inter](https://fonts.google.com/specimen/Inter).

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying)
