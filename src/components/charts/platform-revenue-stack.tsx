"use client";

import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";
import { palette } from "@/lib/tokens";
import { fmtWon, tickK } from "@/lib/format";
import { PLATFORM_KEYS } from "@/lib/data";

const TICK = { fontSize: 11, fill: palette.muted };
const TICK_SM = { fontSize: 10, fill: palette.muted };

const PLATFORM_COLORS: Record<(typeof PLATFORM_KEYS)[number], string> = {
  직접예약:   "#C8102E",
  야놀자:     "#1A1A1A",
  여기어때:   "#6B7280",
  에어비앤비: "#D97706",
  부킹닷컴:   "#2563EB",
  익스피디아: "#059669",
};

type Row = Record<(typeof PLATFORM_KEYS)[number], number> & { month: string };

export function PlatformRevenueStack({ data }: { data: Row[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="month" tick={TICK} tickLine={false} axisLine={false} />
        <YAxis tickFormatter={tickK} tick={TICK_SM} width={44} tickLine={false} axisLine={false} />
        <Tooltip
          formatter={(v: number, name: string) => [fmtWon(v), name]}
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
          labelStyle={{ fontWeight: 600 }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        {PLATFORM_KEYS.map((key) => (
          <Bar key={key} dataKey={key} stackId="rev" fill={PLATFORM_COLORS[key]} maxBarSize={28} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
