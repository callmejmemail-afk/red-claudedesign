import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="text-[11px] font-bold text-muted uppercase tracking-widest2 mb-2.5">
      {children}
    </div>
  );
}
