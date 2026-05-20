"use client";

import { useEffect } from "react";

import { addRecentlyViewed } from "@/lib/client-storage";

type PostViewTrackerProps = {
  slug: string;
  title: string;
};

export function PostViewTracker({ slug, title }: PostViewTrackerProps) {
  useEffect(() => {
    addRecentlyViewed({ slug, title });
  }, [slug, title]);

  return null;
}
