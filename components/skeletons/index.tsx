function SkeletonBlock({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-md bg-muted ${className}`} />;
}

export function HeroSkeleton() {
  return (
    <section className="border-b border-border px-4 py-14">
      <div className="mx-auto max-w-3xl space-y-4 text-center">
        <SkeletonBlock className="mx-auto h-6 w-32 rounded-full" />
        <SkeletonBlock className="h-10 w-full" />
        <SkeletonBlock className="mx-auto h-4 w-4/5" />
        <SkeletonBlock className="mx-auto h-4 w-2/3" />
      </div>
    </section>
  );
}

export function PostCardSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="space-y-3">
        <SkeletonBlock className="h-3 w-1/3" />
        <SkeletonBlock className="h-6 w-5/6" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-4/5" />
        <div className="flex gap-2 pt-2">
          <SkeletonBlock className="h-5 w-14 rounded-full" />
          <SkeletonBlock className="h-5 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function PostGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) => (
        <PostCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export function SidebarSkeleton() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-4">
        <SkeletonBlock className="mb-3 h-4 w-20" />
        <SkeletonBlock className="h-9 w-full" />
      </div>
      <div className="rounded-xl border border-border bg-card p-4">
        <SkeletonBlock className="mb-3 h-4 w-24" />
        <div className="space-y-2">
          <SkeletonBlock className="h-4 w-2/3" />
          <SkeletonBlock className="h-4 w-1/2" />
          <SkeletonBlock className="h-4 w-3/4" />
        </div>
      </div>
    </div>
  );
}
