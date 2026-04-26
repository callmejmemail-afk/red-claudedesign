export function Header() {
  return (
    <header
      className="sticky top-0 z-[100] bg-brand-black text-white shadow-header h-14 px-4 sm:px-8 flex items-center justify-between"
    >
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <div className="bg-brand-red text-white font-black text-xs sm:text-sm px-2 sm:px-2.5 py-1 rounded tracking-wider2 shrink-0">
          HOLMES RED
        </div>
        <div className="min-w-0">
          <div className="text-[13px] sm:text-[15px] font-bold tracking-tightish truncate">
            명동 마케팅 성과 대시보드
          </div>
          <div className="hidden sm:block text-[10px] text-white/50 mt-px">
            Myeongdong Marketing Analytics
          </div>
        </div>
      </div>
      <div className="hidden md:block text-[11px] text-white/45 tracking-wideish shrink-0">
        데이터 기준: 2025-12-31 &nbsp;|&nbsp; 더미데이터 시뮬레이션
      </div>
    </header>
  );
}
