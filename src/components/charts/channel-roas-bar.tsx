"use client";

import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Cell, LabelList,
} from "recharts";
import { palette } from "@/lib/tokens";
import { shortenChannel } from "@/lib/format";

type Row = { channel: string; roas: number };

const TICK = { fontSize: 11, fill: palette.muted };

export function ChannelRoasBar({ data }: { data: Row[] }) {
  const sorted = [...data].sort((a, b) => b.roas - a.roas);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={sorted} layout="vertical" margin={{ top: 4, right: 40, left: 8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
        <XAxis
          type="number" domain={[0, 14]}
          tickFormatter={(v) => `${v}x`} tick={TICK}
          tickLine={false} axisLine={false}
        />
        <YAxis
          type="category" dataKey="channel"
          tick={TICK} width={110} tickFormatter={shortenChannel}
          tickLine={false} axisLine={false}
        />
        <Tooltip
          formatter={(v: number) => [`${v.toFixed(1)}x`, "ROAS"]}
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
        />
        <Bar dataKey="roas" radius={[0, 4, 4, 0]} maxBarSize={20}>
          {sorted.map((d, i) => (
            <Cell
              key={i}
              fill={d.roas >= 6 ? palette.red : d.roas >= 3 ? palette.black : palette.muted}
            />
          ))}
          <LabelList
            dataKey="roas"
            position="right"
            formatter={(v: number) => `${v.toFixed(1)}x`}
            style={{ fontSize: 11, fill: palette.muted, fontWeight: 600 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
