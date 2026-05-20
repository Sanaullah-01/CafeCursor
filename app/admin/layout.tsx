import Link from "next/link";

import { SignOutButton } from "@/components/auth/sign-out-button";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
          <nav className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <Link className="font-medium text-foreground" href="/admin">
              Dashboard
            </Link>
            <Link className="hover:text-foreground" href="/admin/posts/new">
              New post
            </Link>
            <Link className="hover:text-foreground" href="/">
              View site
            </Link>
          </nav>
          <SignOutButton />
        </div>
      </header>
      {children}
    </div>
  );
}
