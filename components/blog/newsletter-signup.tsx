"use client";

import { useFormState, useFormStatus } from "react-dom";

import { subscribeNewsletter } from "@/lib/actions/newsletter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Joining…" : "Subscribe"}
    </Button>
  );
}

export function NewsletterSignup() {
  const [state, formAction] = useFormState(subscribeNewsletter, {});

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="text-lg font-semibold">Newsletter</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Weekly highlights — no spam, unsubscribe anytime.
      </p>

      <form
        action={formAction}
        className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="flex-1 space-y-2">
          <Label htmlFor="newsletter-email">Email</Label>
          <Input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <SubmitButton />
      </form>

      {state.ok ? (
        <p className="mt-3 text-sm text-brand-cyan" role="status">
          Thanks — you&apos;re subscribed.
        </p>
      ) : null}
      {state.error ? (
        <p className="mt-3 text-sm text-destructive" role="alert">
          {state.error}
        </p>
      ) : null}
    </div>
  );
}
