# Production deployment (Vercel)

This app targets **Vercel** with **Next.js App Router**, **Neon PostgreSQL**, **Auth.js**, **Google OAuth**, and **Cloudinary** for image uploads.

## 1. Vercel project

1. Import the Git repository in [Vercel](https://vercel.com).
2. Framework preset: **Next.js** (auto-detected).
3. **Build command:** `npm run build` (default).
4. **Install command:** `npm install` (default). `postinstall` runs `prisma generate`.

`vercel.json` pins the framework to Next.js so Vercel uses the standard Next pipeline.

## 2. Environment variables

Set the following in **Vercel → Project → Settings → Environment Variables** (Production and Preview as needed). Copy from `.env.example` and fill real values.

| Variable | Notes |
|----------|--------|
| `DATABASE_URL` | Pooled Neon URL with `?sslmode=require`. |
| `DIRECT_URL` | Direct (non-pooler) URL for migrations / Prisma tools. |
| `AUTH_SECRET` | `openssl rand -base64 32` |
| `AUTH_URL` | **Production:** `https://your-domain.com` (must match the public origin for Auth.js). |
| `NEXT_PUBLIC_SITE_URL` | **Recommended:** same as public site URL, no trailing slash. Used for canonical URLs, OG, sitemap, and `robots.txt`. If unset, falls back to `AUTH_URL` then `VERCEL_URL`. |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | OAuth client; add authorized redirect URI: `https://your-domain.com/api/auth/callback/google`. |
| `CLOUDINARY_CLOUD_NAME` | Required for `/api/upload`. |
| `CLOUDINARY_API_KEY` | |
| `CLOUDINARY_API_SECRET` | |
| `CLOUDINARY_UPLOAD_FOLDER` | Optional folder prefix (default `blog-platform`). |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 measurement ID (loaded only when set). |

**Custom domain:** After DNS is configured, set `AUTH_URL` and `NEXT_PUBLIC_SITE_URL` to the custom HTTPS origin so metadata and auth callbacks stay correct.

## 3. Analytics

- **Vercel Analytics:** enabled via `<Analytics />` in `app/layout.tsx` (package `@vercel/analytics`). Turn on **Analytics** for the project in the Vercel dashboard.
- **Google Analytics:** set `NEXT_PUBLIC_GA_ID` to enable the script in `components/seo/google-analytics.tsx`.

## 4. SEO and metadata

- **Default metadata, Open Graph, Twitter cards:** `app/layout.tsx` (+ `metadataBase` from `getSiteUrl()`).
- **Dynamic post metadata:** `app/blog/[slug]/page.tsx`.
- **Default OG image:** `app/opengraph-image.tsx` (route `/opengraph-image`).
- **Sitemap:** `app/sitemap.ts` → `/sitemap.xml`.
- **Robots:** `app/robots.ts` → `/robots.txt` (disallows `/admin` and `/api`).
- **Structured data:** `WebsiteJsonLd` in layout; `ArticleJsonLd` on post pages.

## 5. Cloudinary uploads (production check)

1. Set all three Cloudinary env vars on Vercel.
2. Sign in as **admin**, open post create/edit, upload a cover image (or call `POST /api/upload` with multipart field `file`).
3. Expect **HTTP 200** and JSON `{ "url": "https://res.cloudinary.com/..." }`. The API uses `secure: true` and returns **HTTPS** `secure_url` (exposed as `url` in the response).
4. **`next.config.mjs`** allows `next/image` optimization for `res.cloudinary.com`. Non-Cloudinary cover URLs still render with a plain `<img>`.

## 6. Error handling

- **Route errors:** `app/error.tsx` (Try again + home).
- **Root shell errors:** `app/global-error.tsx`.
- **Missing pages:** `app/not-found.tsx`.

## 7. Do not commit secrets

Keep `.env` local only. Use Vercel env storage for production values.
