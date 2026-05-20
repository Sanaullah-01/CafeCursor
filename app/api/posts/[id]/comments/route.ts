import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { jsonError, requireAdminSession } from "@/lib/api/response";
import { commentCreateBodySchema } from "@/lib/validations/comment";
import type { NextRequest } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const postId = params.id;
  const pending = request.nextUrl.searchParams.get("pending") === "1";

  const postExists = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true, published: true },
  });

  if (!postExists) {
    return jsonError("Post not found", 404);
  }

  if (!postExists.published) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
      return jsonError("Post not found", 404);
    }
  }

  if (pending) {
    const adminOrError = await requireAdminSession();
    if (adminOrError instanceof Response) return adminOrError;

    const comments = await prisma.comment.findMany({
      where: { postId },
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { id: true, name: true, email: true, image: true } },
      },
    });

    return Response.json({ comments });
  }

  const comments = await prisma.comment.findMany({
    where: { postId, approved: true },
    orderBy: { createdAt: "asc" },
    include: {
      user: { select: { id: true, name: true, image: true } },
    },
  });

  return Response.json({ comments });
}

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const postId = params.id;

  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true, published: true },
  });

  if (!post?.published) {
    return jsonError("Post not found", 404);
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return jsonError("Invalid JSON body", 400);
  }

  const parsed = commentCreateBodySchema.safeParse(raw);
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const session = await auth();

  if (!session?.user) {
    if (!parsed.data.authorName?.trim() || !parsed.data.authorEmail?.trim()) {
      return jsonError(
        "authorName and authorEmail are required for guest comments",
        422
      );
    }
  }

  const comment = await prisma.comment.create({
    data: {
      content: parsed.data.content.trim(),
      postId,
      userId: session?.user?.id ?? null,
      authorName:
        session?.user?.name ?? parsed.data.authorName?.trim() ?? null,
      authorEmail:
        session?.user?.email ?? parsed.data.authorEmail?.trim() ?? null,
      approved: false,
    },
    include: {
      user: { select: { id: true, name: true, image: true } },
    },
  });

  return Response.json(
    {
      comment: {
        id: comment.id,
        content: comment.content,
        approved: comment.approved,
        createdAt: comment.createdAt,
      },
      message:
        "Comment submitted — it will appear after moderation.",
    },
    { status: 201 }
  );
}
