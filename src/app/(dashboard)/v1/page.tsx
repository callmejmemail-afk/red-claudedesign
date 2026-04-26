import { KPICard } from "@/components/kpi-card";
import { ChartCard } from "@/components/chart-card";
import { InsightPanel } from "@/components/insight-panel";
import { SectionLabel } from "@/components/section-label";
import { SpendRevenueLine } from "@/components/charts/spend-revenue-line";
import { ChannelRoasBar } from "@/components/charts/channel-roas-bar";
import { PlatformRevenueStack } from "@/components/charts/platform-revenue-stack";

import {
  channelROAS, monthlyOverview, platformRevenue, summary, parsePeriod,
} from "@/lib/data";
import { view1Insights } from "@/lib/insights";
import { fmtWon, fmtRoas, fmtPct, withSign } from "@/lib/format";

type Props = { searchParams: { period?: string } };

export default function View1Page({ searchParams }: Props) {
  const { period, n } = parsePeriod(searchParams.period);
  const overview = monthlyOverview.slice(-n);
  const platRev = platformRevenue.slice(-n);
  const periodSub = period === "올해" ? "올해 전체" : `최근 ${n}개월`;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <KPICard
          title="마케팅 기여 매출"
          value={fmtWon(summary.totalRevenue)}
          tilde
          delta={withSign(12.4, "%")}
          deltaLabel="전월 대비"
          direction="up"
          sub="라스트클릭 7일 귀속"
        />
        <KPICard
          title="전체 ROAS"
          value={`${fmtRoas(summary.totalRoas)}x`}
          delta="목표(3.5x) 초과"
          direction="up"
        />
        <KPICard
          title="총 광고비"
          value={fmtWon(summary.totalSpend)}
          delta={withSign(8.2, "%")}
          deltaLabel="전월 대비"
          direction="up"
          goodWhen="down"
        />
        <KPICard
          title="예약 전환수"
          value={`${summary.conversionsThisMonth}건`}
          delta={withSign(23, "건", 0)}
          deltaLabel="전월 대비"
          direction="up"
        />
        <KPICard
          title="객실 점유율"
          value={fmtPct(summary.occupancyRate)}
          delta={withSign(summary.occupancyDeltaYoY, "%p")}
          deltaLabel="전년 동기 대비"
          direction="up"
        />
      </div>

      <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="월별 광고비 vs 마케팅 기여 매출" sub={`${periodSub} · 투자-성과 상관`} height={280}>
          <SpendRevenueLine data={overview} />
        </ChartCard>
        <ChartCard title="채널별 ROAS 순위" sub="목표 3.5x 이상은 레드 강조" height={280}>
          <ChannelRoasBar data={channelROAS} />
        </ChartCard>
      </div>

      <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ChartCard title="월별 예약 플랫폼 기여 매출" sub={`${periodSub} · 플랫폼별 누적`} height={280}>
            <PlatformRevenueStack data={platRev} />
          </ChartCard>
        </div>
        <div>
          <SectionLabel>AI 인사이트</SectionLabel>
          <InsightPanel insights={view1Insights()} />
        </div>
      </div>
    </div>
  );
}
