import { describe, expect, it } from "vitest";

import { escapeRegExp, splitByHighlight } from "@/lib/highlight";

describe("highlight", () => {
  it("escapes regex special characters", () => {
    expect(escapeRegExp("a+b?")).toBe("a\\+b\\?");
  });

  it("marks matching segments case-insensitively", () => {
    const segments = splitByHighlight("Hello World", "world");
    expect(segments).toEqual([
      { text: "Hello ", match: false },
      { text: "World", match: true },
    ]);
  });

  it("returns single segment when query is empty", () => {
    expect(splitByHighlight("Hello", "")).toEqual([
      { text: "Hello", match: false },
    ]);
  });
});
