"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

type Props = {
  value: number;
  size?: number;
};

export function ReadinessRing({ value, size = 200 }: Props) {
  const rest = Math.max(0, 100 - value);
  const data = [
    { name: "score", v: value },
    { name: "rest", v: rest },
  ];

  return (
    <div className="relative min-h-0 min-w-0" style={{ width: size, height: size }}>
      <ResponsiveContainer width={size} height={size}>
        <PieChart>
          <defs>
            <linearGradient id="readinessGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <Pie
            data={data}
            dataKey="v"
            cx="50%"
            cy="50%"
            innerRadius="72%"
            outerRadius="100%"
            startAngle={90}
            endAngle={-270}
            stroke="none"
            isAnimationActive
          >
            <Cell fill="url(#readinessGrad)" />
            <Cell fill="rgba(148, 163, 184, 0.22)" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold tracking-tight">{value}</span>
        <span className="text-xs font-medium text-muted">Readiness</span>
      </div>
    </div>
  );
}
