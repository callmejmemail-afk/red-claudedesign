"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/cn";

const PERIODS = ["이번 달", "최근 3개월", "최근 6개월", "올해"];
const COMPARISONS = ["전월", "전년"];
const CHANNELS = [
  "전체", "인스타그램", "페이스북", "네이버 예약", "네이버 스마트플레이스",
  "구글 호텔광고", "카카오 채널", "블로그", "유튜브",
];
const PLATFORMS = [
  "전체", "직접예약", "야놀자", "여기어때", "에어비앤비", "부킹닷컴", "익스피디아",
];

const DEFAULTS: Record<string, string> = {
  period: "올해",
  channel: "전체",
  platform: "전체",
  comparison: "전월",
};

export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const get = (key: string) => searchParams.get(key) ?? DEFAULTS[key];

  const set = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === DEFAULTS[key]) params.delete(key);
    else params.set(key, value);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const sel =
    "h-[34px] border border-border rounded-md px-2.5 text-xs text-brand-black bg-surface cursor-pointer outline-none focus:border-brand-red transition-colors";

  return (
    <div
      className={cn(
        "sticky top-14 z-[95] bg-surface border-b border-border px-4 sm:px-8 py-2.5",
        "flex items-center gap-2 sm:gap-3 flex-wrap shadow-bar",
      )}
    >
      <span className="text-[11px] font-semibold text-muted tracking-wider2">필터</span>

      <select className={sel} value={get("period")} onChange={(e) => set("period", e.target.value)}>
        {PERIODS.map((p) => <option key={p}>{p}</option>)}
      </select>
      <select className={sel} value={get("channel")} onChange={(e) => set("channel", e.target.value)}>
        {CHANNELS.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select className={sel} value={get("platform")} onChange={(e) => set("platform", e.target.value)}>
        {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
      </select>

      <div className="flex gap-1 ml-1">
        {COMPARISONS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => set("comparison", c)}
            className={cn(
              "h-[34px] px-3.5 border rounded-md text-xs font-medium cursor-pointer transition-colors",
              get("comparison") === c
                ? "bg-brand-red text-white border-brand-red"
                : "bg-surface text-brand-black border-border hover:border-brand-red/40",
            )}
          >
            {c} 대비
          </button>
        ))}
      </div>

      <div className="hidden lg:block ml-auto text-[11px] text-muted">
        데이터 기준: 2025-12-31 (더미)
      </div>
    </div>
  );
}
