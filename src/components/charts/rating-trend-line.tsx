"use client";

import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";
import { palette } from "@/lib/tokens";
import { REVIEW_PLATFORMS } from "@/lib/data";

const COLORS: Record<(typeof REVIEW_PLATFORMS)[number], string> = {
  "네이버 지도":    palette.red,
  "구글 지도":      palette.black,
  "에어비앤비":     palette.warning,
  "트립어드바이저": "#2563EB",
};

const TICK = { fontSize: 11, fill: palette.muted };
const TICK_SM = { fontSize: 10, fill: palette.muted };

type Row = { month: string } & Record<(typeof REVIEW_PLATFORMS)[number], number>;

export function RatingTrendLine({ data }: { data: Row[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="month" tick={TICK} tickLine={false} axisLine={false} />
        <YAxis
          domain={[3.8, 5.0]}
          tickFormatter={(v: number) => v.toFixed(1)}
          tick={TICK_SM} width={32}
          tickLine={false} axisLine={false}
        />
        <Tooltip
          formatter={(v: number, name: string) => [`${v.toFixed(2)}점`, name]}
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        {REVIEW_PLATFORMS.map((p) => (
          <Line
            key={p} type="monotone" dataKey={p}
            stroke={COLORS[p]} strokeWidth={2} dot={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
