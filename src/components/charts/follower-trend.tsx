"use client";

import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";
import { palette } from "@/lib/tokens";

const TICK = { fontSize: 11, fill: palette.muted };
const TICK_SM = { fontSize: 10, fill: palette.muted };

type Row = { month: string; 인스타그램: number; 페이스북: number };

export function FollowerTrend({ data }: { data: Row[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="month" tick={TICK} tickLine={false} axisLine={false} />
        <YAxis
          tick={TICK_SM} tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}K`}
          width={36} tickLine={false} axisLine={false}
        />
        <Tooltip
          formatter={(v: number, name: string) => [`${v.toLocaleString("ko-KR")}명`, name]}
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Line type="monotone" dataKey="인스타그램" stroke={palette.red} strokeWidth={2.5} dot={false} />
        <Line type="monotone" dataKey="페이스북" stroke={palette.black} strokeWidth={2} strokeDasharray="4 3" dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
