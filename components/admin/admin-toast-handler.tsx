"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

const TOAST_MESSAGES: Record<string, string> = {
  "post-created": "Post created successfully",
  "post-updated": "Post updated successfully",
  "post-deleted": "Post deleted",
};

export function AdminToastHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const key = searchParams.get("toast");
    if (!key || !TOAST_MESSAGES[key]) return;

    toast.success(TOAST_MESSAGES[key]);

    const next = new URLSearchParams(searchParams.toString());
    next.delete("toast");
    const qs = next.toString();
    router.replace(qs ? `/admin?${qs}` : "/admin");
  }, [searchParams, router]);

  return null;
}
