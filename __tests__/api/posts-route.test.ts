import { describe, expect, it, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const mockGetPublishedPostsPaginated = vi.fn();
const mockRequireAdminSession = vi.fn();

vi.mock("@/lib/prisma", () => ({
  prisma: {},
}));

vi.mock("@/lib/data/posts", () => ({
  getPublishedPostsPaginated: (...args: unknown[]) =>
    mockGetPublishedPostsPaginated(...args),
}));

vi.mock("@/lib/api/response", () => ({
  requireAdminSession: () => mockRequireAdminSession(),
  jsonError: (message: string, status: number) =>
    Response.json({ error: message }, { status }),
}));

import { GET } from "@/app/api/posts/route";

describe("GET /api/posts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns public paginated posts", async () => {
    mockGetPublishedPostsPaginated.mockResolvedValue({
      posts: [{ id: "1", title: "Test" }],
      total: 1,
      totalPages: 1,
    });

    const request = new NextRequest("http://localhost/api/posts?page=1&limit=9");
    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.posts).toHaveLength(1);
    expect(mockGetPublishedPostsPaginated).toHaveBeenCalledWith({
      page: 1,
      pageSize: 9,
      query: undefined,
    });
  });

  it("rejects invalid scope", async () => {
    const request = new NextRequest(
      "http://localhost/api/posts?scope=invalid"
    );
    const response = await GET(request);

    expect(response.status).toBe(400);
  });
});
