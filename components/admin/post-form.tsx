"use client";

import { useTransition, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { createPost, updatePost } from "@/lib/actions/posts";
import { postFormSchema, type PostFormValues } from "@/lib/validations/post";
import { CoverImageUpload } from "@/components/admin/cover-image-upload";
import { MdEditor } from "@/components/admin/md-editor";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type SelectableCategory = {
  id: string;
  name: string;
};

type PostFormProps = {
  categories: SelectableCategory[];
  postId?: string;
  defaultValues?: Partial<PostFormValues>;
};

const emptyValues: PostFormValues = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  categoryId: "",
  tags: "",
  featured: false,
  published: false,
};

function buildFormData(values: PostFormValues) {
  const fd = new FormData();
  fd.append("title", values.title);
  fd.append("slug", values.slug ?? "");
  fd.append("excerpt", values.excerpt ?? "");
  fd.append("content", values.content);
  fd.append("coverImage", values.coverImage ?? "");
  fd.append("categoryId", values.categoryId ?? "");
  fd.append("tags", values.tags ?? "");
  fd.append("featured", values.featured ? "true" : "false");
  fd.append("published", values.published ? "true" : "false");
  return fd;
}

export function PostForm({ categories, postId, defaultValues }: PostFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const form = useForm<PostFormValues>({
    resolver: zodResolver(postFormSchema),
    defaultValues: { ...emptyValues, ...defaultValues },
  });

  const onSubmit = (values: PostFormValues) => {
    setError(null);
    startTransition(async () => {
      const fd = buildFormData(values);

      if (postId) {
        const result = await updatePost(postId, fd);
        if (!result.ok) {
          setError(result.message);
        }
        return;
      }

      const result = await createPost(fd);
      if (result && !result.ok) {
        setError(result.message);
      }
    });
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="mx-auto max-w-3xl space-y-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" {...form.register("title")} disabled={pending} />
          {form.formState.errors.title ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.title.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug">Slug (optional)</Label>
          <Input id="slug" {...form.register("slug")} disabled={pending} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="categoryId">Category</Label>
          <select
            id="categoryId"
            {...form.register("categoryId")}
            disabled={pending}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50"
          >
            <option value="">None</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="excerpt">Excerpt</Label>
          <textarea
            id="excerpt"
            {...form.register("excerpt")}
            disabled={pending}
            rows={3}
            className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50"
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="coverImage">Cover image URL (optional)</Label>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              id="coverImage"
              {...form.register("coverImage")}
              disabled={pending}
              placeholder="https://"
              className="min-w-[200px] flex-1"
            />
            <CoverImageUpload
              disabled={pending}
              onUploaded={(url) =>
                form.setValue("coverImage", url, { shouldDirty: true })
              }
            />
          </div>
          {form.formState.errors.coverImage ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.coverImage.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="tags">Tags</Label>
          <Input
            id="tags"
            {...form.register("tags")}
            disabled={pending}
            placeholder="react, prisma, auth"
          />
          <p className="text-xs text-muted-foreground">Comma-separated</p>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Content (Markdown)</Label>
        <Controller
          name="content"
          control={form.control}
          render={({ field }) => (
            <MdEditor value={field.value} onChange={field.onChange} />
          )}
        />
        {form.formState.errors.content ? (
          <p className="text-sm text-destructive">
            {form.formState.errors.content.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...form.register("featured")} disabled={pending} />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...form.register("published")} disabled={pending} />
          Published
        </label>
      </div>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <Button type="submit" disabled={pending} aria-busy={pending}>
        {pending ? (
          <>
            <LoadingSpinner className="mr-2" />
            Saving…
          </>
        ) : postId ? (
          "Update post"
        ) : (
          "Create post"
        )}
      </Button>
    </form>
  );
}
