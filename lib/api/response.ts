import { auth } from "@/lib/auth";
import type { Session } from "next-auth";

export function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function requireAdminSession(): Promise<
  Session | Response
> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return jsonError("Unauthorized", 401);
  }
  return session;
}
