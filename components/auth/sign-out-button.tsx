"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export function SignOutButton() {
  const [pending, setPending] = useState(false);

  return (
    <Button
      type="button"
      variant="outline"
      disabled={pending}
      aria-label="Sign out"
      onClick={() => {
        setPending(true);
        toast.success("Signed out");
        signOut({ callbackUrl: "/" });
      }}
    >
      {pending ? (
        <>
          <LoadingSpinner className="mr-2" />
          Signing out…
        </>
      ) : (
        "Sign out"
      )}
    </Button>
  );
}
