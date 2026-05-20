"use client";

import { useCallback, useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { toast } from "sonner";

import { EmptyState } from "@/components/ui/empty-state";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type CommentRow = {
  id: string;
  content: string;
  createdAt: string;
  authorName?: string | null;
  user?: { name: string | null } | null;
};

type PostCommentsProps = {
  postId: string;
  isAuthenticated?: boolean;
  userName?: string | null;
};

export function PostComments({
  postId,
  isAuthenticated = false,
  userName,
}: PostCommentsProps) {
  const [comments, setComments] = useState<CommentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [content, setContent] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");

  const loadComments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/posts/${postId}/comments`);
      if (!res.ok) throw new Error("Failed to load");
      const data = (await res.json()) as { comments: CommentRow[] };
      setComments(data.comments ?? []);
    } catch {
      toast.error("Could not load comments");
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!content.trim()) return;

    setSubmitting(true);
    try {
      const body: Record<string, string> = { content: content.trim() };
      if (!isAuthenticated) {
        body.authorName = authorName.trim();
        body.authorEmail = authorEmail.trim();
      }

      const res = await fetch(`/api/posts/${postId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        toast.error(data.error ?? "Failed to submit comment");
        return;
      }

      toast.success(
        data.message ?? "Comment submitted — it will appear after moderation."
      );
      setContent("");
      if (!isAuthenticated) {
        setAuthorName("");
        setAuthorEmail("");
      }
      await loadComments();
    } catch {
      toast.error("Failed to submit comment");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className="mx-auto max-w-3xl border-t border-border px-4 py-12"
      aria-labelledby="comments-heading"
    >
      <h2
        id="comments-heading"
        className="mb-6 flex items-center gap-2 text-xl font-semibold"
      >
        <MessageSquare className="h-5 w-5 text-brand-cyan" aria-hidden />
        Comments
        <span className="text-sm font-normal text-muted-foreground">
          ({comments.length})
        </span>
      </h2>

      <form onSubmit={handleSubmit} className="mb-10 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="comment-content">Your comment</Label>
          <textarea
            id="comment-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={4}
            disabled={submitting}
            className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            placeholder="Share your thoughts…"
          />
        </div>

        {!isAuthenticated ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="comment-name">Name</Label>
              <Input
                id="comment-name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                required
                disabled={submitting}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="comment-email">Email</Label>
              <Input
                id="comment-email"
                type="email"
                value={authorEmail}
                onChange={(e) => setAuthorEmail(e.target.value)}
                required
                disabled={submitting}
              />
            </div>
          </div>
        ) : userName ? (
          <p className="text-sm text-muted-foreground">
            Commenting as <span className="text-foreground">{userName}</span>
          </p>
        ) : null}

        <Button type="submit" disabled={submitting}>
          {submitting ? (
            <>
              <LoadingSpinner className="mr-2" />
              Submitting…
            </>
          ) : (
            "Post comment"
          )}
        </Button>
      </form>

      {loading ? (
        <div className="flex justify-center py-8" role="status" aria-live="polite">
          <LoadingSpinner label="Loading comments" />
        </div>
      ) : comments.length ? (
        <ul className="space-y-4">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="rounded-xl border border-border bg-card p-4"
            >
              <p className="text-sm text-foreground">{comment.content}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {comment.user?.name ?? comment.authorName ?? "Anonymous"} ·{" "}
                {new Date(comment.createdAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={MessageSquare}
          title="No comments yet"
          description="Be the first to share your thoughts on this post."
        />
      )}
    </section>
  );
}
