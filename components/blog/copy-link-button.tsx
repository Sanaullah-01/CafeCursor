"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

type CopyLinkButtonProps = {
  url: string;
};

export function CopyLinkButton({ url }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const [pending, setPending] = useState(false);

  async function copy() {
    setPending(true);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link");
    } finally {
      setPending(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={copy}
      disabled={pending}
      aria-label={copied ? "Link copied" : "Copy link to post"}
    >
      {pending ? (
        <LoadingSpinner className="mr-2 h-3.5 w-3.5" />
      ) : copied ? (
        <Check className="mr-2 h-3.5 w-3.5" aria-hidden />
      ) : (
        <Link2 className="mr-2 h-3.5 w-3.5" aria-hidden />
      )}
      {copied ? "Copied" : "Copy link"}
    </Button>
  );
}
