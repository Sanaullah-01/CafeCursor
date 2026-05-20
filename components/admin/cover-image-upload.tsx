"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

type CoverImageUploadProps = {
  onUploaded: (url: string) => void;
  disabled?: boolean;
};

export function CoverImageUpload({
  onUploaded,
  disabled,
}: CoverImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(file: File) {
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed");
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });

      const data = (await res.json()) as { url?: string; error?: string };

      if (!res.ok) {
        toast.error(data.error ?? "Upload failed");
        return;
      }

      if (data.url) {
        onUploaded(data.url);
        toast.success("Image uploaded successfully");
      }
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        aria-label="Upload cover image"
        disabled={disabled || uploading}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled || uploading}
        onClick={() => inputRef.current?.click()}
        aria-label="Upload cover image to Cloudinary"
      >
        {uploading ? (
          <LoadingSpinner className="mr-2 h-3.5 w-3.5" />
        ) : (
          <Upload className="mr-2 h-3.5 w-3.5" aria-hidden />
        )}
        {uploading ? "Uploading…" : "Upload image"}
      </Button>
    </>
  );
}
