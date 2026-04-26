"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const TABS = [
  { id: "v1", href: "/v1", label: "경영 요약",   sub: "임원·예산 설득용" },
  { id: "v2", href: "/v2", label: "채널 성과",   sub: "CMO 의사결정용" },
  { id: "v3", href: "/v3", label: "SNS·콘텐츠", sub: "팀원 실행용" },
  { id: "v4", href: "/v4", label: "리뷰·AEO",    sub: "브랜드 관리용" },
];

export function TabNav() {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "sticky top-[97px] z-[90] bg-surface border-b border-border",
        "px-4 sm:px-8 flex gap-0 overflow-x-auto",
      )}
    >
      {TABS.map((t) => {
        const active = pathname.startsWith(t.href);
        return (
          <Link
            key={t.id}
            href={t.href}
            className={cn(
              "py-3 sm:py-3.5 px-3 sm:px-6 -mb-px transition-colors shrink-0",
              "border-b-[3px]",
              active ? "border-brand-red" : "border-transparent hover:border-brand-red/30",
            )}
          >
            <div
              className={cn(
                "text-[13px] leading-tight",
                active ? "font-bold text-brand-black" : "font-medium text-muted",
              )}
            >
              {t.label}
            </div>
            <div
              className={cn(
                "hidden sm:block text-[10px] mt-0.5",
                active ? "text-brand-red" : "text-muted",
              )}
            >
              {t.sub}
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
