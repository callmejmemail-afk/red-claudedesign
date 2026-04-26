"use client";

import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";
import { palette } from "@/lib/tokens";

const CHANNELS = ["네이버 예약", "인스타그램", "구글 호텔광고", "카카오 채널"] as const;

const COLORS: Record<(typeof CHANNELS)[number], string> = {
  "네이버 예약":   palette.red,
  "인스타그램":    "#2563EB",
  "구글 호텔광고": palette.muted,
  "카카오 채널":   palette.warning,
};

type Row = { month: string } & Record<(typeof CHANNELS)[number], number>;

const TICK = { fontSize: 11, fill: palette.muted };
const TICK_SM = { fontSize: 10, fill: palette.muted };

export function ChannelTrendLine({ data }: { data: Row[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="month" tick={TICK} tickLine={false} axisLine={false} />
        <YAxis
          tick={TICK_SM} tickFormatter={(v) => `${v}x`}
          width={36} tickLine={false} axisLine={false}
        />
        <Tooltip
          formatter={(v: number, name: string) => [`${v.toFixed(1)}x`, name]}
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        {CHANNELS.map((ch) => (
          <Line
            key={ch} type="monotone" dataKey={ch}
            stroke={COLORS[ch]} strokeWidth={2} dot={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
