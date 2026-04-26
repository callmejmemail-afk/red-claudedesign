"use client";

import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";
import { palette } from "@/lib/tokens";

type Row = { keyword: string; positive: number; negative: number };

const TICK_SM = { fontSize: 10, fill: palette.muted };
const TICK = { fontSize: 11, fill: palette.muted };

export function ReviewKeywords({ data }: { data: Row[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
        <XAxis type="number" tick={TICK_SM} tickLine={false} axisLine={false} />
        <YAxis
          type="category" dataKey="keyword"
          tick={TICK} width={60} tickLine={false} axisLine={false}
        />
        <Tooltip
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar dataKey="positive" name="긍정" fill={palette.success} stackId="a" radius={[0, 3, 3, 0]} />
        <Bar dataKey="negative" name="부정" fill={palette.danger} stackId="b" radius={[0, 3, 3, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
