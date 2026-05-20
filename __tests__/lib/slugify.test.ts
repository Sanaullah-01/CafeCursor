import { describe, expect, it } from "vitest";

import { slugify } from "@/lib/slugify";

describe("slugify", () => {
  it("lowercases and hyphenates text", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("strips special characters", () => {
    expect(slugify("Next.js & React!")).toBe("nextjs-react");
  });

  it("trims leading and trailing hyphens", () => {
    expect(slugify("  --foo bar--  ")).toBe("foo-bar");
  });
});
