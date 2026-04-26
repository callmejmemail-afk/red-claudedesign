"use client";

import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip,
} from "recharts";
import { palette } from "@/lib/tokens";

type Row = { week: string; rate: number };

const TICK_SM = { fontSize: 10, fill: palette.muted };

export function AeoWeeklyLine({ data }: { data: Row[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="week" tick={TICK_SM} interval={2} tickLine={false} axisLine={false} />
        <YAxis
          domain={[0, 70]}
          tickFormatter={(v: number) => `${v}%`}
          tick={TICK_SM} width={34}
          tickLine={false} axisLine={false}
        />
        <Tooltip
          formatter={(v: number) => [`${v.toFixed(1)}%`, "언급률"]}
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
        />
        <Line type="monotone" dataKey="rate" stroke={palette.red} strokeWidth={2.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
