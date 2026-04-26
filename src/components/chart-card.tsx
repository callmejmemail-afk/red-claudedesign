import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type Props = {
  title: string;
  sub?: string;
  height?: number;
  className?: string;
  children: ReactNode;
};

export function ChartCard({ title, sub, height = 280, className, children }: Props) {
  return (
    <div
      className={cn(
        "rounded-lg bg-surface p-6 shadow-card border border-border",
        className,
      )}
    >
      <div className="mb-4">
        <div className="text-sm font-semibold text-brand-black">{title}</div>
        {sub && <div className="text-[11px] text-muted mt-0.5">{sub}</div>}
      </div>
      <div style={{ height }}>{children}</div>
    </div>
  );
}
