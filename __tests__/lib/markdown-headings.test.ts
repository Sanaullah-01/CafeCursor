import { describe, expect, it } from "vitest";

import { extractMarkdownHeadings } from "@/lib/markdown-headings";

describe("extractMarkdownHeadings", () => {
  it("extracts h2 and h3 headings with stable ids", () => {
    const md = `## Intro\n\n### Details\n\n## Intro`;
    const headings = extractMarkdownHeadings(md);
    expect(headings).toHaveLength(3);
    expect(headings[0]).toMatchObject({ text: "Intro", level: 2, id: "intro" });
    expect(headings[1]).toMatchObject({ text: "Details", level: 3 });
    expect(headings[2].id).toBe("intro-1");
  });
});
