import { describe, expect, it } from "vitest";

import { estimateReadingTimeMinutes } from "@/lib/reading-time";

describe("estimateReadingTimeMinutes", () => {
  it("returns at least 1 minute", () => {
    expect(estimateReadingTimeMinutes("")).toBe(1);
  });

  it("estimates from word count", () => {
    const words = Array.from({ length: 400 }, (_, i) => `word${i}`).join(" ");
    expect(estimateReadingTimeMinutes(words)).toBe(2);
  });
});
