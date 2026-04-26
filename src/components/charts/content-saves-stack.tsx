"use client";

import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";
import { palette } from "@/lib/tokens";
import { CONTENT_TYPES } from "@/lib/data";

const COLORS: Record<(typeof CONTENT_TYPES)[number], string> = {
  릴스:   palette.red,
  캐러셀: palette.black,
  이미지: palette.muted,
  스토리: palette.warning,
};

type Row = { month: string } & Record<(typeof CONTENT_TYPES)[number], number>;

const TICK = { fontSize: 10, fill: palette.muted };

export function ContentSavesStack({ data }: { data: Row[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="month" tick={TICK} tickLine={false} axisLine={false} />
        <YAxis tick={TICK} width={28} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
        />
        <Legend wrapperStyle={{ fontSize: 10 }} />
        {CONTENT_TYPES.map((t) => (
          <Bar key={t} dataKey={t} stackId="saves" fill={COLORS[t]} maxBarSize={24} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
