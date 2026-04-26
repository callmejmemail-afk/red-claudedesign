import { cn } from "@/lib/cn";

type Direction = "up" | "down" | "flat";

type Props = {
  title: string;
  value: string;
  delta?: string;
  deltaLabel?: string;
  direction?: Direction;
  sub?: string;
  tilde?: boolean;
  goodWhen?: "up" | "down";
};

export function KPICard({
  title, value, delta, deltaLabel, direction = "flat", sub, tilde, goodWhen = "up",
}: Props) {
  const good = (direction === "up" && goodWhen === "up") || (direction === "down" && goodWhen === "down");
  const bad = (direction === "down" && goodWhen === "up") || (direction === "up" && goodWhen === "down");
  const deltaColor = good ? "text-success" : bad ? "text-danger" : "text-muted";
  const arrow = direction === "up" ? "▲" : direction === "down" ? "▼" : "—";

  return (
    <div
      className={cn(
        "flex-1 min-w-0 rounded-lg bg-surface p-6 shadow-card",
        "border border-border border-t-4 border-t-brand-red",
      )}
    >
      <div className="text-xs font-medium text-muted tracking-wideish mb-2">{title}</div>
      <div className="text-[26px] leading-tight font-bold text-brand-black mb-2">
        {tilde && <span className="text-sm text-muted">~ </span>}
        {value}
      </div>
      {delta && (
        <div className="flex items-center gap-1.5 text-xs">
          <span className={cn("font-semibold", deltaColor)} aria-label={`change ${arrow}`}>
            {arrow} {delta}
          </span>
          {deltaLabel && <span className="text-muted">{deltaLabel}</span>}
        </div>
      )}
      {sub && <div className="text-[11px] text-muted mt-1">{sub}</div>}
    </div>
  );
}
