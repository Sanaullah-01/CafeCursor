import { prisma } from "@/lib/prisma";
import { toPostCardData } from "@/lib/mappers/post-card";

const publishedWhere = { published: true as const };

const postInclude = {
  category: { select: { name: true } },
  tags: { include: { tag: { select: { name: true } } } },
} as const;

export async function getFeaturedPosts(limit = 5) {
  const posts = await prisma.post.findMany({
    where: { ...publishedWhere, featured: true },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    take: limit,
    include: postInclude,
  });
  return posts.map(toPostCardData);
}

export async function getRecentPosts(params: {
  take?: number;
  excludeIds?: string[];
  query?: string;
}) {
  const { take = 9, excludeIds = [], query } = params;

  const posts = await prisma.post.findMany({
    where: {
      ...publishedWhere,
      ...(excludeIds.length
        ? { id: { notIn: excludeIds } }
        : {}),
      ...(query?.trim()
        ? {
            OR: [
              {
                title: {
                  contains: query.trim(),
                  mode: "insensitive",
                },
              },
              {
                excerpt: {
                  contains: query.trim(),
                  mode: "insensitive",
                },
              },
            ],
          }
        : {}),
    },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    take,
    include: postInclude,
  });

  return posts.map(toPostCardData);
}

export async function getPublishedPostsPaginated(params: {
  page: number;
  pageSize: number;
  query?: string;
}) {
  const { page, pageSize, query } = params;
  const skip = (page - 1) * pageSize;

  const [total, rows] = await prisma.$transaction([
    prisma.post.count({
      where: {
        ...publishedWhere,
        ...(query?.trim()
          ? {
              OR: [
                {
                  title: {
                    contains: query.trim(),
                    mode: "insensitive",
                  },
                },
                {
                  excerpt: {
                    contains: query.trim(),
                    mode: "insensitive",
                  },
                },
              ],
            }
          : {}),
      },
    }),
    prisma.post.findMany({
      where: {
        ...publishedWhere,
        ...(query?.trim()
          ? {
              OR: [
                {
                  title: {
                    contains: query.trim(),
                    mode: "insensitive",
                  },
                },
                {
                  excerpt: {
                    contains: query.trim(),
                    mode: "insensitive",
                  },
                },
              ],
            }
          : {}),
      },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      skip,
      take: pageSize,
      include: postInclude,
    }),
  ]);

  return {
    posts: rows.map(toPostCardData),
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getPostBySlug(slug: string) {
  return prisma.post.findFirst({
    where: { slug, ...publishedWhere },
    include: {
      author: { select: { name: true, image: true } },
      category: true,
      tags: { include: { tag: true } },
    },
  });
}

export async function incrementPostViews(postId: string) {
  await prisma.post.update({
    where: { id: postId },
    data: { viewCount: { increment: 1 } },
  });
}

export async function getRelatedPosts(params: {
  postId: string;
  categoryId?: string | null;
  limit?: number;
}) {
  const { postId, categoryId, limit = 3 } = params;

  const posts = await prisma.post.findMany({
    where: {
      ...publishedWhere,
      id: { not: postId },
      ...(categoryId ? { categoryId } : {}),
    },
    orderBy: [{ publishedAt: "desc" }],
    take: limit,
    include: postInclude,
  });

  if (posts.length >= limit) {
    return posts.map(toPostCardData);
  }

  const fill = await prisma.post.findMany({
    where: {
      ...publishedWhere,
      id: { not: postId, notIn: posts.map((p) => p.id) },
    },
    orderBy: [{ publishedAt: "desc" }],
    take: limit - posts.length,
    include: postInclude,
  });

  return [...posts, ...fill].map(toPostCardData);
}

export async function getAllCategories() {
  return prisma.category.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { posts: { where: publishedWhere } } },
    },
  });
}

export async function getPostsByCategorySlug(slug: string) {
  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      posts: {
        where: publishedWhere,
        orderBy: [{ publishedAt: "desc" }],
        include: postInclude,
      },
    },
  });

  if (!category) return null;

  return {
    category,
    posts: category.posts.map(toPostCardData),
  };
}

export async function getTagWithPosts(slug: string) {
  const tag = await prisma.tag.findUnique({
    where: { slug },
  });

  if (!tag) return null;

  const rows = await prisma.post.findMany({
    where: {
      ...publishedWhere,
      tags: { some: { tagId: tag.id } },
    },
    orderBy: [{ publishedAt: "desc" }],
    include: postInclude,
  });

  return { tag, posts: rows.map(toPostCardData) };
}

export async function getPopularTags(limit = 12) {
  const tags = await prisma.tag.findMany({
    orderBy: { name: "asc" },
    take: limit,
    include: {
      _count: {
        select: {
          posts: {
            where: { post: publishedWhere },
          },
        },
      },
    },
  });

  return tags;
}

export async function getAdminStats() {
  const [posts, viewsAgg, comments] = await prisma.$transaction([
    prisma.post.count(),
    prisma.post.aggregate({ _sum: { viewCount: true } }),
    prisma.comment.count(),
  ]);

  return {
    posts,
    views: viewsAgg._sum.viewCount ?? 0,
    comments,
  };
}

export async function getAdminPosts() {
  return prisma.post.findMany({
    orderBy: [{ updatedAt: "desc" }],
    include: {
      category: { select: { name: true } },
      author: { select: { email: true, name: true } },
    },
  });
}

export async function getPostForAdmin(id: string) {
  return prisma.post.findUnique({
    where: { id },
    include: {
      tags: { include: { tag: true } },
      category: true,
    },
  });
}

export async function listCategoriesForSelect() {
  return prisma.category.findMany({ orderBy: { name: "asc" } });
}
