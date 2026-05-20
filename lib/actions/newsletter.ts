"use server";

import { prisma } from "@/lib/prisma";
import { newsletterSchema } from "@/lib/validations/post";

export async function subscribeNewsletter(
  _prev: unknown,
  formData: FormData
): Promise<{ ok?: boolean; error?: string }> {
  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return {
      error:
        parsed.error.flatten().fieldErrors.email?.[0] ?? "Invalid email",
    };
  }

  try {
    await prisma.newsletterSubscriber.create({
      data: { email: parsed.data.email.trim().toLowerCase() },
    });
    return { ok: true };
  } catch {
    return {
      error: "Could not subscribe (you may already be on the list).",
    };
  }
}
