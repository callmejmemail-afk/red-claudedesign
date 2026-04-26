"use client";

import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Cell, LabelList,
} from "recharts";
import { palette } from "@/lib/tokens";

const TYPE_COLORS: Record<string, string> = {
  릴스:   palette.red,
  캐러셀: palette.black,
  이미지: palette.muted,
  스토리: palette.warning,
};

const TICK = { fontSize: 11, fill: palette.muted };
const TICK_LBL = { fontSize: 12, fill: palette.muted };

type Row = { type: string; avgClicks: number };

export function ContentTypeClicks({ data }: { data: Row[] }) {
  const sorted = [...data].sort((a, b) => b.avgClicks - a.avgClicks);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={sorted} layout="vertical" margin={{ top: 4, right: 50, left: 10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
        <XAxis
          type="number" tick={TICK} tickFormatter={(v) => `${v}회`}
          tickLine={false} axisLine={false}
        />
        <YAxis
          type="category" dataKey="type" tick={TICK_LBL}
          width={50} tickLine={false} axisLine={false}
        />
        <Tooltip
          formatter={(v: number) => [`${v}회`, "평균 예약 클릭"]}
          contentStyle={{ fontSize: 12, borderRadius: 6, border: `1px solid ${palette.border}` }}
        />
        <Bar dataKey="avgClicks" radius={[0, 4, 4, 0]} maxBarSize={28}>
          {sorted.map((d, i) => (
            <Cell key={i} fill={TYPE_COLORS[d.type] ?? palette.muted} />
          ))}
          <LabelList
            dataKey="avgClicks"
            position="right"
            formatter={(v: number) => `${v}회`}
            style={{ fontSize: 11, fill: palette.muted, fontWeight: 600 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
