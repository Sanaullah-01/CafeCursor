import { Suspense } from "react";
import { redirect } from "next/navigation";

import { SignupForm } from "@/components/auth/signup-form";
import { auth } from "@/lib/auth";

export default async function SignupPage() {
  const session = await auth();
  if (session?.user) {
    redirect(session.user.role === "ADMIN" ? "/admin" : "/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
        <SignupForm />
      </Suspense>
    </main>
  );
}
