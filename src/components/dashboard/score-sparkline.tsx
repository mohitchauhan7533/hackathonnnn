"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { w: "W1", s: 62 },
  { w: "W2", s: 68 },
  { w: "W3", s: 71 },
  { w: "W4", s: 74 },
  { w: "W5", s: 78 },
];

export function ScoreSparkline() {
  return (
    <div className="h-32 w-full min-h-32 min-w-0">
      <ResponsiveContainer width="100%" height={128}>
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="w" tick={{ fontSize: 10, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
          <YAxis hide domain={["dataMin - 5", "dataMax + 5"]} />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid rgba(148,163,184,0.2)",
              background: "rgba(15,23,42,0.92)",
            }}
            labelStyle={{ color: "#e2e8f0" }}
          />
          <Area
            type="monotone"
            dataKey="s"
            stroke="#8b5cf6"
            strokeWidth={2}
            fill="url(#sparkFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
