import { KPICard } from "@/components/kpi-card";
import { ChartCard } from "@/components/chart-card";
import { InsightPanel } from "@/components/insight-panel";
import { SectionLabel } from "@/components/section-label";
import { ContentTypeClicks } from "@/components/charts/content-type-clicks";
import { FollowerTrend } from "@/components/charts/follower-trend";
import { DowReach } from "@/components/charts/dow-reach";
import { ContentSavesStack } from "@/components/charts/content-saves-stack";

import {
  contentTypeClicks, followerTrend, dayOfWeekReach, contentSaves, summary, parsePeriod,
} from "@/lib/data";
import { view3Insights } from "@/lib/insights";
import { withSign } from "@/lib/format";

type Props = { searchParams: { period?: string } };

export default function View3Page({ searchParams }: Props) {
  const { period, n } = parsePeriod(searchParams.period);
  const followers = followerTrend.slice(-n);
  const saves = contentSaves.slice(-n);
  const periodSub = period === "올해" ? "올해 전체" : `최근 ${n}개월`;
  const reels = contentTypeClicks.find((c) => c.type === "릴스");
  const image = contentTypeClicks.find((c) => c.type === "이미지");
  const reelsRatio = reels && image ? reels.reach / image.reach : 0;

  const followerDelta = summary.followersInsta - summary.followersInstaPrev;
  const followerSign = followerDelta > 0 ? "+" : followerDelta < 0 ? "−" : "";
  const clickDelta = summary.avgBookingClicksPerPost - summary.avgBookingClicksPerPostPrev;
  const saveDelta = summary.saveRate - summary.saveRatePrev;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <KPICard
          title="인스타 팔로워"
          value={`${summary.followersInsta.toLocaleString("ko-KR")}명`}
          delta={`${followerSign}${Math.abs(followerDelta).toLocaleString("ko-KR")}명`}
          deltaLabel="전월 대비"
          direction={followerDelta > 0 ? "up" : "down"}
        />
        <KPICard
          title="게시물당 평균 예약 클릭"
          value={`${summary.avgBookingClicksPerPost}회`}
          delta={withSign(clickDelta, "회", 0)}
          deltaLabel="전월 대비"
          direction={clickDelta > 0 ? "up" : "down"}
        />
        <KPICard
          title="릴스 평균 도달"
          value={summary.reelsAvgReach.toLocaleString("ko-KR")}
          delta={`이미지 대비 ${reelsRatio.toFixed(1)}배`}
          direction="up"
        />
        <KPICard
          title="저장률 (저장 / 도달)"
          value={`${summary.saveRate.toFixed(1)}%`}
          delta={withSign(saveDelta, "%p")}
          deltaLabel="전월 대비"
          direction={saveDelta > 0 ? "up" : "down"}
          goodWhen="up"
        />
      </div>

      <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard
          title="콘텐츠 유형별 예약 클릭수 평균"
          sub="어떤 형식이 예약으로 이어지는가"
          height={300}
        >
          <ContentTypeClicks data={contentTypeClicks} />
        </ChartCard>
        <ChartCard title="월별 팔로워 성장 추이" sub={`${periodSub} · 인스타·페이스북`} height={300}>
          <FollowerTrend data={followers} />
        </ChartCard>
      </div>

      <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ChartCard title="요일별 평균 도달" sub="최적 게시 요일 파악" height={260}>
            <DowReach data={dayOfWeekReach} />
          </ChartCard>
          <ChartCard title="월별 콘텐츠 유형 저장수" sub={`${periodSub} · 관심 유발 콘텐츠`} height={260}>
            <ContentSavesStack data={saves} />
          </ChartCard>
        </div>
        <div>
          <SectionLabel>AI 인사이트</SectionLabel>
          <InsightPanel insights={view3Insights()} />
        </div>
      </div>
    </div>
  );
}
