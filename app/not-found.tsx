import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">404</p>
        <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
        <p className="max-w-md text-muted-foreground">
          That URL doesn&apos;t exist or may have been removed.
        </p>
      </div>
      <Link
        href="/"
        className="rounded-lg bg-brand-cyan px-4 py-2 text-sm font-medium text-background hover:opacity-90"
      >
        Back to home
      </Link>
    </div>
  );
}
