"use client";

import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Cell,
} from "recharts";
import { palette } from "@/lib/tokens";

type Row = { day: string; reach: number };

const TICK = { fontSize: 12, fill: palette.muted };
const TICK_SM = { fontSize: 10, fill: palette.muted };

export function DowReach({ data }: { data: Row[] }) {
  const max = Math.max(...data.map((d) => d.reach));
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="day" tick={TICK} tickLine={false} axisLine={false} />
        <YAxis
          tick={TICK_SM} tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}K`}
          width={32} tickLine={false} axisLine={false}
        />
        <Tooltip
          formatter={(v: number) => [v.toLocaleString("ko-KR"), "평균 도달"]}
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
        />
        <Bar dataKey="reach" radius={[3, 3, 0, 0]} maxBarSize={32}>
          {data.map((d, i) => {
            const fill = d.reach === max ? palette.red : d.day === "일" ? palette.muted : palette.black;
            const fillOpacity = d.day === "일" ? 0.4 : d.reach === max ? 1 : 0.85;
            return <Cell key={i} fill={fill} fillOpacity={fillOpacity} />;
          })}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
