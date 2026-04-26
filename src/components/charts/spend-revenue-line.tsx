"use client";

import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";
import { palette } from "@/lib/tokens";
import { fmtWon, tickK } from "@/lib/format";

type Row = { month: string; adSpend: number; revenue: number };

const TICK = { fontSize: 11, fill: palette.muted };
const TICK_SM = { fontSize: 10, fill: palette.muted };

export function SpendRevenueLine({ data }: { data: Row[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="month" tick={TICK} tickLine={false} axisLine={false} />
        <YAxis tickFormatter={tickK} tick={TICK_SM} width={44} tickLine={false} axisLine={false} />
        <Tooltip
          formatter={(v: number, name: string) => [fmtWon(v), name]}
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
          labelStyle={{ fontWeight: 600 }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Line
          type="monotone" dataKey="adSpend" name="광고비"
          stroke={palette.muted} strokeWidth={2} strokeDasharray="4 3" dot={false}
        />
        <Line
          type="monotone" dataKey="revenue" name="기여 매출"
          stroke={palette.red} strokeWidth={2.5} dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
