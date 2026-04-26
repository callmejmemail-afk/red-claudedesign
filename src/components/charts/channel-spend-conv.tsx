"use client";

import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";
import { palette } from "@/lib/tokens";
import { tickK, shortenChannel } from "@/lib/format";

type Row = { channel: string; spend: number; conversions: number };

const TICK = { fontSize: 10, fill: palette.muted };

export function ChannelSpendConv({ data }: { data: Row[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 28 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis
          dataKey="channel" tick={TICK} tickFormatter={shortenChannel}
          angle={-20} textAnchor="end" interval={0}
          tickLine={false} axisLine={false}
        />
        <YAxis yAxisId="left" tickFormatter={tickK} tick={TICK} width={44} tickLine={false} axisLine={false} />
        <YAxis yAxisId="right" orientation="right" tick={TICK} width={30} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar yAxisId="left" dataKey="spend" name="광고비" fill={palette.muted} fillOpacity={0.7} radius={[3, 3, 0, 0]} />
        <Bar yAxisId="right" dataKey="conversions" name="전환수" fill={palette.red} radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
