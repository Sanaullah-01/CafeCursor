import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { jsonError, requireAdminSession } from "@/lib/api/response";
import {
  deletePostRecord,
  updatePostRecord,
} from "@/lib/posts-mutation-service";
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

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN";

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: {
        select: { id: true, name: true, image: true },
      },
      category: true,
      tags: { include: { tag: true } },
      _count: { select: { comments: true } },
    },
  });

  if (!post) {
    return jsonError("Post not found", 404);
  }

  if (!post.published && !isAdmin) {
    return jsonError("Post not found", 404);
  }

  return Response.json({ post });
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const adminOrError = await requireAdminSession();
  if (adminOrError instanceof Response) return adminOrError;

  const { id } = params;

  const existing = await prisma.post.findUnique({ where: { id } });
  if (!existing) {
    return jsonError("Post not found", 404);
  }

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

  const post = await updatePostRecord(id, parsed.data, existing.publishedAt);

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath("/admin");

  return Response.json({
    post: {
      id: post.id,
      title: post.title,
      slug: post.slug,
      published: post.published,
      featured: post.featured,
    },
  });
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const adminOrError = await requireAdminSession();
  if (adminOrError instanceof Response) return adminOrError;

  const { id } = params;

  const existing = await prisma.post.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existing) {
    return jsonError("Post not found", 404);
  }

  await deletePostRecord(id);

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin");

  return new Response(null, { status: 204 });
}
