import { prisma } from "@/lib/prisma";
import { estimateReadingTimeMinutes } from "@/lib/reading-time";
import { slugify } from "@/lib/slugify";
import type { PostFormValues } from "@/lib/validations/post";

export async function resolveTagIdsFromString(tagsRaw: string | undefined) {
  if (!tagsRaw?.trim()) return [];

  const names = tagsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const ids: string[] = [];

  for (const name of names) {
    const slug = slugify(name);
    if (!slug) continue;

    const tag = await prisma.tag.upsert({
      where: { slug },
      create: { name, slug },
      update: {},
    });
    ids.push(tag.id);
  }

  return ids;
}

export async function ensureUniquePostSlug(
  candidate: string,
  excludePostId?: string
) {
  let slug = candidate;
  let suffix = 0;

  while (true) {
    const existing = await prisma.post.findFirst({
      where: excludePostId
        ? { slug, NOT: { id: excludePostId } }
        : { slug },
    });

    if (!existing) return slug;

    suffix += 1;
    slug = `${candidate}-${suffix}`;
  }
}

function buildSlugFromInput(data: PostFormValues) {
  let base = data.slug?.trim() ? slugify(data.slug.trim()) : slugify(data.title);
  if (!base) base = `post-${Date.now()}`;
  return base;
}

export async function createPostRecord(authorId: string, data: PostFormValues) {
  const baseSlug = buildSlugFromInput(data);
  const slug = await ensureUniquePostSlug(baseSlug);
  const readingTime = estimateReadingTimeMinutes(data.content);
  const tagIds = await resolveTagIdsFromString(data.tags);

  return prisma.post.create({
    data: {
      title: data.title.trim(),
      slug,
      excerpt: data.excerpt?.trim() || null,
      content: data.content,
      coverImage: data.coverImage?.trim() || null,
      featured: data.featured,
      published: data.published,
      publishedAt: data.published ? new Date() : null,
      readingTime,
      authorId,
      categoryId: data.categoryId?.trim() || null,
      tags: {
        create: tagIds.map((tagId) => ({
          tag: { connect: { id: tagId } },
        })),
      },
    },
    include: {
      category: { select: { name: true, slug: true } },
      tags: { include: { tag: { select: { name: true, slug: true } } } },
    },
  });
}

export async function updatePostRecord(
  postId: string,
  data: PostFormValues,
  existingPublishedAt: Date | null
) {
  const baseSlug = buildSlugFromInput(data);
  const slug = await ensureUniquePostSlug(baseSlug, postId);
  const readingTime = estimateReadingTimeMinutes(data.content);
  const tagIds = await resolveTagIdsFromString(data.tags);

  return prisma.$transaction(async (tx) => {
    await tx.postTag.deleteMany({ where: { postId } });

    return tx.post.update({
      where: { id: postId },
      data: {
        title: data.title.trim(),
        slug,
        excerpt: data.excerpt?.trim() || null,
        content: data.content,
        coverImage: data.coverImage?.trim() || null,
        featured: data.featured,
        published: data.published,
        publishedAt: data.published
          ? existingPublishedAt ?? new Date()
          : null,
        readingTime,
        categoryId: data.categoryId?.trim() || null,
        tags: {
          create: tagIds.map((tagId) => ({
            tag: { connect: { id: tagId } },
          })),
        },
      },
      include: {
        category: { select: { name: true, slug: true } },
        tags: { include: { tag: { select: { name: true, slug: true } } } },
      },
    });
  });
}

export async function deletePostRecord(postId: string) {
  await prisma.post.delete({ where: { id: postId } });
}
