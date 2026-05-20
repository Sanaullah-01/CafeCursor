import { prisma } from "@/lib/prisma";

export type ChartPoint = {
  label: string;
  value: number;
};

function monthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function formatMonthLabel(key: string) {
  const [year, month] = key.split("-");
  const d = new Date(Number(year), Number(month) - 1, 1);
  return d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
}

function buildLastMonths(count: number) {
  const keys: string[] = [];
  const now = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    keys.push(monthKey(d));
  }
  return keys;
}

export async function getAdminChartSeries(months = 6) {
  const monthKeys = buildLastMonths(months);
  const start = new Date(
    Number(monthKeys[0].split("-")[0]),
    Number(monthKeys[0].split("-")[1]) - 1,
    1
  );

  const [posts, comments] = await Promise.all([
    prisma.post.findMany({
      where: { createdAt: { gte: start } },
      select: { createdAt: true, viewCount: true, publishedAt: true },
    }),
    prisma.comment.findMany({
      where: { createdAt: { gte: start } },
      select: { createdAt: true },
    }),
  ]);

  const postsByMonth = new Map(monthKeys.map((k) => [k, 0]));
  const viewsByMonth = new Map(monthKeys.map((k) => [k, 0]));
  const commentsByMonth = new Map(monthKeys.map((k) => [k, 0]));

  for (const post of posts) {
    const key = monthKey(post.createdAt);
    if (postsByMonth.has(key)) {
      postsByMonth.set(key, (postsByMonth.get(key) ?? 0) + 1);
    }
    const viewKey = monthKey(post.publishedAt ?? post.createdAt);
    if (viewsByMonth.has(viewKey)) {
      viewsByMonth.set(
        viewKey,
        (viewsByMonth.get(viewKey) ?? 0) + post.viewCount
      );
    }
  }

  for (const comment of comments) {
    const key = monthKey(comment.createdAt);
    if (commentsByMonth.has(key)) {
      commentsByMonth.set(key, (commentsByMonth.get(key) ?? 0) + 1);
    }
  }

  const toSeries = (map: Map<string, number>): ChartPoint[] =>
    monthKeys.map((key) => ({
      label: formatMonthLabel(key),
      value: map.get(key) ?? 0,
    }));

  return {
    postsCreated: toSeries(postsByMonth),
    views: toSeries(viewsByMonth),
    comments: toSeries(commentsByMonth),
  };
}
