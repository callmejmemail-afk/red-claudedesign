import type { Insight } from "@/types/data";
import { cn } from "@/lib/cn";

const ICON: Record<Insight["type"], string> = {
  이상: "⚡",
  기회: "📈",
  경고: "⚠️",
};

const COLOR: Record<Insight["type"], string> = {
  이상: "text-danger",
  기회: "text-success",
  경고: "text-warning",
};

const TYPE_LABEL: Record<Insight["type"], string> = {
  이상: "이상 탐지",
  기회: "기회 발견",
  경고: "추세 경고",
};

export function InsightPanel({ insights }: { insights: Insight[] }) {
  return (
    <div className="flex flex-col gap-2.5">
      {insights.map((ins, i) => (
        <div
          key={i}
          className={cn(
            "flex gap-2.5 items-start",
            "bg-insight rounded-r-lg pl-4 pr-4 py-3",
            "border-l-4 border-brand-red",
          )}
        >
          <span className="text-[15px] leading-snug shrink-0" aria-hidden>
            {ICON[ins.type]}
          </span>
          <div>
            <div className={cn("text-[11px] font-bold mb-0.5 tracking-wider2", COLOR[ins.type])}>
              {TYPE_LABEL[ins.type]}
            </div>
            <div className="text-xs text-brand-black leading-relaxed">{ins.text}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
