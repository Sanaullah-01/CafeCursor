"use client";

import { useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { isBookmarked, toggleBookmark } from "@/lib/client-storage";

type BookmarkButtonProps = {
  slug: string;
  title: string;
};

export function BookmarkButton({ slug, title }: BookmarkButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isBookmarked(slug));
  }, [slug]);

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-pressed={saved}
      aria-label={saved ? `Remove bookmark for ${title}` : `Bookmark ${title}`}
      onClick={() => {
        const next = toggleBookmark(slug);
        setSaved(next);
        toast.success(next ? "Saved to bookmarks" : "Removed from bookmarks");
      }}
    >
      <Bookmark
        className={`mr-2 h-3.5 w-3.5 ${saved ? "fill-brand-purple text-brand-purple" : ""}`}
        aria-hidden
      />
      {saved ? "Bookmarked" : "Bookmark"}
    </Button>
  );
}
