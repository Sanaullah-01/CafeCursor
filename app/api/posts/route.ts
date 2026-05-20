import { revalidatePath } from "next/cache";
import { NextRequest } from "next/server";

import { prisma } from "@/lib/prisma";
import { getPublishedPostsPaginated } from "@/lib/data/posts";
import { jsonError, requireAdminSession } from "@/lib/api/response";
import { createPostRecord } from "@/lib/posts-mutation-service";
import { postFormSchema } from "@/lib/validations/post";

function normalizeTagsField(body: Record<string, unknown>) {
  const tags = body.tags;
  if (Array.isArray(tags)) {
    return {
      ...body,
      tags: tags.filter((t) => typeof t === "string").join(", "),
    };
  }
  return body;
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams;
  const page = Math.max(1, Number(url.get("page")) || 1);
  const limit = Math.min(50, Math.max(1, Number(url.get("limit")) || 9));
  const q = url.get("q") ?? undefined;
  const scope = url.get("scope") ?? "public";

  if (scope === "admin") {
    const admin = await requireAdminSession();
    if (admin instanceof Response) return admin;

    const where = q?.trim()
      ? {
          OR: [
            { title: { contains: q.trim(), mode: "insensitive" as const } },
            { excerpt: { contains: q.trim(), mode: "insensitive" as const } },
          ],
        }
      : {};

    const [total, rows] = await prisma.$transaction([
      prisma.post.count({ where }),
      prisma.post.findMany({
        where,
        orderBy: [{ updatedAt: "desc" }],
        skip: (page - 1) * limit,
        take: limit,
        include: {
          author: { select: { id: true, name: true, email: true } },
          category: { select: { name: true, slug: true } },
        },
      }),
    ]);

    return Response.json({
      posts: rows,
      page,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  }

  if (scope !== "public") {
    return jsonError(
      'Invalid scope. Use "public" or "admin" (admin requires authentication).',
      400
    );
  }

  const result = await getPublishedPostsPaginated({
    page,
    pageSize: limit,
    query: q,
  });

  return Response.json(result);
}

export async function POST(request: NextRequest) {
  const admin = await requireAdminSession();
  if (admin instanceof Response) return admin;

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return jsonError("Invalid JSON body", 400);
  }

  if (!raw || typeof raw !== "object") {
    return jsonError("Invalid body", 400);
  }

  const body = normalizeTagsField(raw as Record<string, unknown>);

  const parsed = postFormSchema.safeParse({
    ...body,
    featured: Boolean(body.featured),
    published: Boolean(body.published),
  });

  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const post = await createPostRecord(admin.user!.id, parsed.data);

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin");

  return Response.json(
    {
      post: {
        id: post.id,
        title: post.title,
        slug: post.slug,
        published: post.published,
      },
    },
    { status: 201 }
  );
}
