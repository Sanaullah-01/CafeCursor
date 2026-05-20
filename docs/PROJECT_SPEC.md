# Full-Stack Blog Platform --- Project Specification

## Project Overview

Build a modern full-stack blog platform optimized for content creation
and reading experience.

Theme: - Pure black background - Dark gray content sections - Neon
purple/cyan accent colors - Mobile-first responsive design

------------------------------------------------------------------------

# Tech Stack

## Frontend

-   Next.js 14 (App Router)
-   Tailwind CSS
-   shadcn/ui
-   Framer Motion
-   React Markdown + remark-gfm
-   React Hook Form
-   Zod
-   Zustand
-   TanStack Query
-   @uiw/react-md-editor

## Backend

-   PostgreSQL (Neon)
-   Prisma ORM
-   Auth.js (NextAuth v5)
-   Cloudinary
-   Next.js API Routes

## Deployment

-   Vercel

------------------------------------------------------------------------

# Design System

## Colors

Primary: - #000000

Secondary: - #1a1a1a

Accent: - #8b5cf6 - #06b6d4

Text: - #ffffff - #e5e5e5

Typography: - Inter

------------------------------------------------------------------------

# Features

## Public Features

-   Homepage
-   Featured hero carousel
-   Blog listing with pagination
-   Single blog page
-   Markdown rendering
-   Search
-   Category filtering
-   Tag filtering
-   Newsletter signup
-   Related posts
-   Reading time estimation
-   Social sharing

## Admin Features

Authentication: - Email/password login - Google OAuth

Dashboard: - Total posts - Views - Comments statistics

Content: - Create post - Edit post - Delete post - Publish/unpublish

Management: - Categories - Tags - Comment moderation

------------------------------------------------------------------------

# Animation Requirements

-   Hover effects
-   Scroll reveal animations
-   Smooth transitions
-   Animated mobile navigation
-   Loading skeletons
-   Smooth page transitions

------------------------------------------------------------------------

# Folder Structure


    /blog-platform
    ├── app
    ├── components
    ├── lib
    ├── prisma
    ├── public
    ├── docs
    ├── hooks
    ├── store
    ├── types
    └── utils

------------------------------------------------------------------------

# Database Schema Updates

Add user roles:

``` prisma
enum Role {
 USER
 ADMIN
}
```

User:

``` prisma
role Role @default(USER)
```

Post additions:

``` prisma
featured Boolean @default(false)
readingTime Int?
```

------------------------------------------------------------------------

# Security

Authentication: - Auth.js v5 - Protected routes

Rate Limiting: - Upstash Redis

Limit: - Login attempts - Comment submissions - Post creation

Validation: - Zod

------------------------------------------------------------------------

# SEO

Implement:

-   Metadata API
-   OpenGraph images
-   Sitemap.xml
-   RSS feed
-   Structured data
-   Robots.txt

------------------------------------------------------------------------

# Cursor Workflow

Do NOT build the project in a single prompt.

Use phased implementation.

## Phase 1

-   Create Next.js project
-   Install dependencies
-   Configure Tailwind
-   Configure dark theme
-   Initialize shadcn/ui
-   Setup Prisma
-   Create project folders

## Phase 2

-   Connect Neon database
-   Configure Auth.js
-   Credentials + Google OAuth
-   Protected routes

## Phase 3

Build components:

-   Header
-   HeroSection
-   Footer
-   Sidebar
-   PostCard
-   PostGrid
-   Skeletons

## Phase 4

Pages:

-   Homepage
-   Blog page
-   Single post page
-   Categories
-   Admin dashboard
-   Create/Edit post pages

## Phase 5

API Routes:

-   Posts CRUD
-   Upload API
-   Comments API

## Phase 6

Final:

-   SEO
-   RSS
-   Testing
-   Performance optimization
-   Deploy to Vercel

------------------------------------------------------------------------

# Cursor Initial Prompt

Read `/docs/PROJECT_SPEC.md` and use it as the source of truth.

Follow architecture exactly.

------------------------------------------------------------------------

# Production Deployment Architecture

## Live Deployment Stack

Frontend + API:
- Vercel (Free tier initially)

Database:
- Neon PostgreSQL

Authentication:
- Auth.js (NextAuth v5)

Image Storage:
- Cloudinary

Domain:
- GitHub Student Developer Pack custom domain

Analytics (Optional):
- Vercel Analytics
- Google Analytics (GA4)

Monitoring (Optional):
- Vercel Speed Insights
- Sentry

------------------------------------------------------------------------

# Production Environment Variables

Required for deployment:

```env
# Database
DATABASE_URL=
DIRECT_URL=

# Authentication
AUTH_SECRET=
AUTH_URL=

# OAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Analytics (optional)
NEXT_PUBLIC_GA_ID=
```

Notes:

- Never commit .env or .env.local
- Configure variables inside Vercel Project Settings
- Production AUTH_URL must match the deployed domain

------------------------------------------------------------------------

# Domain Configuration

Domain source:
- GitHub Student Developer Pack free domain

Production domain examples:

- blog.yourname.me
- yourblog.dev
- yourname.tech

DNS setup:

Vercel Nameservers:

ns1.vercel-dns.com
ns2.vercel-dns.com

OR use:

A Record:
76.76.21.21

CNAME:
cname.vercel-dns.com

------------------------------------------------------------------------

# Deployment Workflow

Step 1:
Push project to GitHub

Step 2:
Import GitHub repository into Vercel

Step 3:
Configure environment variables

Step 4:
Connect Neon database

Step 5:
Connect Cloudinary

Step 6:
Connect custom domain

Step 7:
Enable Analytics

Step 8:
Deploy production build

------------------------------------------------------------------------

# Pre-Deployment Checklist

Core:

✓ Authentication working  
✓ Admin routes protected  
✓ Database connected  
✓ API routes working  
✓ Cloudinary upload working  
✓ Markdown rendering working  
✓ Search functionality working  

SEO:

✓ Sitemap.xml  
✓ robots.txt  
✓ OpenGraph metadata  
✓ Structured data  

Performance:

✓ Images optimized
✓ Loading skeletons
✓ Lazy loading
✓ Responsive design tested

Security:

✓ Rate limiting enabled
✓ Zod validation
✓ Protected API routes
✓ Environment variables secured

------------------------------------------------------------------------

# Phase 6 Update

Final Production Tasks:

- Connect Vercel deployment
- Configure GitHub Student Pack domain
- Setup production environment variables
- Enable analytics
- Configure SEO
- Test production build
- Performance optimization
- Go live

------------------------------------------------------------------------
