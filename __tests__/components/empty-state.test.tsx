import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FileQuestion } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";

describe("EmptyState", () => {
  it("renders title and description", () => {
    render(
      <EmptyState
        icon={FileQuestion}
        title="No posts yet"
        description="Check back later."
      />
    );

    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByText("No posts yet")).toBeInTheDocument();
    expect(screen.getByText("Check back later.")).toBeInTheDocument();
  });
});
