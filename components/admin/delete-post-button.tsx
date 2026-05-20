"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { deletePost } from "@/lib/actions/posts";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

type DeletePostButtonProps = {
  postId: string;
};

export function DeletePostButton({ postId }: DeletePostButtonProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      variant="destructive"
      disabled={pending}
      aria-label="Delete post"
      onClick={() => {
        if (!confirm("Delete this post permanently?")) return;
        startTransition(async () => {
          const res = await deletePost(postId);
          if (res.ok) {
            toast.success("Post deleted");
            router.push("/admin?toast=post-deleted");
            router.refresh();
          } else {
            toast.error(res.message ?? "Failed to delete post");
          }
        });
      }}
    >
      {pending ? (
        <>
          <LoadingSpinner className="mr-2" />
          Deleting…
        </>
      ) : (
        "Delete"
      )}
    </Button>
  );
}
