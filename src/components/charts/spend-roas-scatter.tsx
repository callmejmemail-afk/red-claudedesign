"use client";

import {
  ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis,
  CartesianGrid, Tooltip, Cell, ReferenceLine, LabelList,
} from "recharts";
import { palette } from "@/lib/tokens";
import { fmtWon, tickK } from "@/lib/format";

type Row = { channel: string; spend: number; roas: number; z: number };

const TICK = { fontSize: 10, fill: palette.muted };

type TooltipPayload = { payload: Row };

function ScatterTip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div
      style={{
        background: "#fff", border: `1px solid ${palette.border}`,
        borderRadius: 6, padding: "8px 12px", fontSize: 12,
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{d.channel}</div>
      <div>광고비: {fmtWon(d.spend)}</div>
      <div>ROAS: {d.roas.toFixed(1)}x</div>
    </div>
  );
}

export function SpendRoasScatter({ data, target = 3.5 }: { data: Row[]; target?: number }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 4, right: 24, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis
          type="number" dataKey="spend" name="광고비"
          tickFormatter={tickK} tick={TICK}
          tickLine={false} axisLine={false}
        />
        <YAxis
          type="number" dataKey="roas" name="ROAS"
          domain={[0, 14]} tickFormatter={(v) => `${v}x`} tick={TICK}
          tickLine={false} axisLine={false}
        />
        <ZAxis dataKey="z" range={[40, 200]} />
        <Tooltip cursor={{ strokeDasharray: "3 3" }} content={<ScatterTip />} />
        <ReferenceLine
          y={target} stroke={palette.danger} strokeDasharray="4 4"
          label={{ value: `목표 ${target}x`, position: "right", fill: palette.danger, fontSize: 11 }}
        />
        <Scatter data={data}>
          {data.map((d, i) => (
            <Cell
              key={i}
              fill={d.roas < 3 ? palette.muted : d.roas > 5 ? palette.red : palette.black}
              fillOpacity={0.75}
            />
          ))}
          <LabelList
            dataKey="channel"
            position="top"
            style={{ fontSize: 10, fill: palette.black, fontWeight: 600 }}
          />
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  );
}
