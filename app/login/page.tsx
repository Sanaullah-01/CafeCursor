import { Suspense } from "react";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/auth/login-form";
import { auth } from "@/lib/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: { callbackUrl?: string };
}) {
  const session = await auth();
  if (session?.user) {
    const destination =
      session.user.role === "ADMIN"
        ? (searchParams.callbackUrl ?? "/admin")
        : "/";
    redirect(destination);
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
