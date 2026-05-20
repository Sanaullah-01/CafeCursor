"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  createPostRecord,
  deletePostRecord,
  updatePostRecord,
} from "@/lib/posts-mutation-service";
import { postFormSchema } from "@/lib/validations/post";

export type PostActionResult =
  | { ok: true }
  | { ok: false; message: string };

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }
  return session;
}

function parsePostForm(formData: FormData) {
  const featuredRaw = formData.get("featured");
  const publishedRaw = formData.get("published");

  return postFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") ?? undefined,
    excerpt: formData.get("excerpt") ?? undefined,
    content: formData.get("content"),
    coverImage: formData.get("coverImage") ?? undefined,
    categoryId: formData.get("categoryId") ?? undefined,
    tags: formData.get("tags") ?? undefined,
    featured: featuredRaw === "true" || featuredRaw === "on",
    published: publishedRaw === "true" || publishedRaw === "on",
  });
}

export async function createPost(formData: FormData): Promise<PostActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  const parsed = parsePostForm(formData);
  if (!parsed.success) {
    const msg =
      parsed.error.flatten().fieldErrors.title?.[0] ??
      parsed.error.flatten().fieldErrors.content?.[0] ??
      "Invalid form data";
    return { ok: false, message: msg };
  }

  const data = parsed.data;
  const session = await auth();

  await createPostRecord(session!.user.id, data);

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin");

  redirect("/admin?toast=post-created");
}

export async function updatePost(
  postId: string,
  formData: FormData
): Promise<PostActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  const existingPost = await prisma.post.findUnique({ where: { id: postId } });
  if (!existingPost) {
    return { ok: false, message: "Post not found" };
  }

  const parsed = parsePostForm(formData);
  if (!parsed.success) {
    const msg =
      parsed.error.flatten().fieldErrors.title?.[0] ??
      parsed.error.flatten().fieldErrors.content?.[0] ??
      "Invalid form data";
    return { ok: false, message: msg };
  }

  const updated = await updatePostRecord(
    postId,
    parsed.data,
    existingPost.publishedAt
  );

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${updated.slug}`);
  revalidatePath("/admin");

  redirect("/admin?toast=post-updated");
}

export async function deletePost(postId: string): Promise<PostActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  await deletePostRecord(postId);

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin");

  return { ok: true };
}
