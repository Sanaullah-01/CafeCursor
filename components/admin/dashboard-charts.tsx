"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { ChartPoint } from "@/lib/data/admin-analytics";

type DashboardChartsProps = {
  postsCreated: ChartPoint[];
  views: ChartPoint[];
  comments: ChartPoint[];
};

function ChartCard({
  title,
  description,
  data,
  color,
}: {
  title: string;
  description: string;
  data: ChartPoint[];
  color: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-4 h-56 w-full" role="img" aria-label={`${title} chart`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: "#a3a3a3", fontSize: 11 }}
              axisLine={{ stroke: "#262626" }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: "#a3a3a3", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "#1a1a1a",
                border: "1px solid #262626",
                borderRadius: "8px",
                color: "#fff",
              }}
              cursor={{ fill: "rgba(139, 92, 246, 0.12)" }}
            />
            <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function DashboardCharts({
  postsCreated,
  views,
  comments,
}: DashboardChartsProps) {
  return (
    <section
      className="grid gap-4 lg:grid-cols-3"
      aria-label="Analytics charts"
    >
      <ChartCard
        title="Posts created"
        description="New posts per month"
        data={postsCreated}
        color="#8b5cf6"
      />
      <ChartCard
        title="Views"
        description="Total views by publish month"
        data={views}
        color="#06b6d4"
      />
      <ChartCard
        title="Comments"
        description="Comments received per month"
        data={comments}
        color="#a78bfa"
      />
    </section>
  );
}
