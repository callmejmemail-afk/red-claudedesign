import { KPICard } from "@/components/kpi-card";
import { ChartCard } from "@/components/chart-card";
import { InsightPanel } from "@/components/insight-panel";
import { SectionLabel } from "@/components/section-label";
import { ChannelSpendConv } from "@/components/charts/channel-spend-conv";
import { ChannelTrendLine } from "@/components/charts/channel-trend-line";
import { SpendRoasScatter } from "@/components/charts/spend-roas-scatter";

import {
  channelROAS, channelPerf, channelTrend, scatterData, parsePeriod,
} from "@/lib/data";
import { view2Insights } from "@/lib/insights";
import { withSign } from "@/lib/format";

type Props = { searchParams: { period?: string } };

export default function View2Page({ searchParams }: Props) {
  const { period, n } = parsePeriod(searchParams.period);
  const trend = channelTrend.slice(-n);
  const periodSub = period === "올해" ? "올해 전체" : `최근 ${n}개월`;
  const sortedRoas = [...channelROAS].sort((a, b) => b.roas - a.roas);
  const best = sortedRoas[0];
  const worst = sortedRoas[sortedRoas.length - 1];

  const totalSpend = channelPerf.reduce((s, c) => s + c.spend, 0);
  const top3 = [...channelPerf].sort((a, b) => b.spend - a.spend).slice(0, 3);
  const top3Share = (top3.reduce((s, c) => s + c.spend, 0) / totalSpend) * 100;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <KPICard
          title="최고 ROAS 채널"
          value={best.channel}
          delta={`${best.roas.toFixed(1)}x`}
          deltaLabel="전월 동 채널"
          direction="up"
        />
        <KPICard
          title="최저 ROAS 채널"
          value={worst.channel}
          delta={`${worst.roas.toFixed(1)}x`}
          deltaLabel="전월 동 채널"
          direction="down"
          goodWhen="up"
        />
        <KPICard
          title="채널 평균 전환율"
          value="4.1%"
          delta={withSign(-0.3, "%p")}
          deltaLabel="전월 대비"
          direction="down"
          goodWhen="up"
        />
        <KPICard
          title="상위 3채널 예산 집중도"
          value={`${top3Share.toFixed(0)}%`}
          delta={withSign(4, "%p", 0)}
          deltaLabel="전월 대비"
          direction="up"
          goodWhen="down"
          sub={top3.map((c) => c.channel).join(" · ")}
        />
      </div>

      <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="채널별 광고비 vs 전환수" sub="비용-성과 비교" height={300}>
          <ChannelSpendConv data={channelPerf} />
        </ChartCard>
        <ChartCard title="주요 채널 ROAS 월별 추이" sub={`${periodSub} · 채널 성과 변화`} height={300}>
          <ChannelTrendLine data={trend} />
        </ChartCard>
      </div>

      <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ChartCard
            title="광고비 vs ROAS 산점도"
            sub="버블 크기 = 광고비 규모, 점선 = 목표 3.5x"
            height={280}
          >
            <SpendRoasScatter data={scatterData} target={3.5} />
          </ChartCard>
        </div>
        <div>
          <SectionLabel>AI 인사이트</SectionLabel>
          <InsightPanel insights={view2Insights()} />
        </div>
      </div>
    </div>
  );
}
