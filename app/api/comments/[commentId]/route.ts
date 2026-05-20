import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import { jsonError, requireAdminSession } from "@/lib/api/response";
import { commentModerationBodySchema } from "@/lib/validations/comment";

export async function PATCH(
  request: Request,
  { params }: { params: { commentId: string } }
) {
  const adminOrError = await requireAdminSession();
  if (adminOrError instanceof Response) return adminOrError;

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return jsonError("Invalid JSON body", 400);
  }

  const parsed = commentModerationBodySchema.safeParse(raw);
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const existing = await prisma.comment.findUnique({
    where: { id: params.commentId },
    include: { post: { select: { slug: true } } },
  });

  if (!existing) {
    return jsonError("Comment not found", 404);
  }

  const comment = await prisma.comment.update({
    where: { id: params.commentId },
    data: { approved: parsed.data.approved },
  });

  revalidatePath(`/blog/${existing.post.slug}`);

  return Response.json({
    comment: {
      id: comment.id,
      approved: comment.approved,
      updatedAt: comment.updatedAt,
    },
  });
}

export async function DELETE(
  _request: Request,
  { params }: { params: { commentId: string } }
) {
  const adminOrError = await requireAdminSession();
  if (adminOrError instanceof Response) return adminOrError;

  const existing = await prisma.comment.findUnique({
    where: { id: params.commentId },
    include: { post: { select: { slug: true } } },
  });

  if (!existing) {
    return jsonError("Comment not found", 404);
  }

  await prisma.comment.delete({
    where: { id: params.commentId },
  });

  revalidatePath(`/blog/${existing.post.slug}`);

  return new Response(null, { status: 204 });
}
