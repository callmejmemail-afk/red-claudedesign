import { KPICard } from "@/components/kpi-card";
import { ChartCard } from "@/components/chart-card";
import { InsightPanel } from "@/components/insight-panel";
import { SectionLabel } from "@/components/section-label";
import { RatingTrendLine } from "@/components/charts/rating-trend-line";
import { ReviewKeywords } from "@/components/charts/review-keywords";
import { AeoHeatmap } from "@/components/charts/aeo-heatmap";
import { AeoWeeklyLine } from "@/components/charts/aeo-weekly-line";

import {
  ratingTrend, reviewKeywords, aeoHeatmap, aeoWeekly,
  AEO_ENGINES, REVIEW_PLATFORMS, summary, parsePeriod,
} from "@/lib/data";
import { view4Insights } from "@/lib/insights";
import { withSign } from "@/lib/format";

type Props = { searchParams: { period?: string } };

export default function View4Page({ searchParams }: Props) {
  const { period, n } = parsePeriod(searchParams.period);
  const ratings = ratingTrend.slice(-n);
  const periodSub = period === "올해" ? "올해 전체" : `최근 ${n}개월`;
  // Lowest platform from latest month
  const last = ratingTrend[ratingTrend.length - 1];
  const lowest = REVIEW_PLATFORMS
    .map((p) => ({ platform: p, rating: last[p] }))
    .sort((a, b) => a.rating - b.rating)[0];

  // AEO mention rate (any engine non-none)
  const mentioned = aeoHeatmap.filter((r) =>
    AEO_ENGINES.some((e) => r[e] !== "none"),
  ).length;
  const mentionRate = Math.round((mentioned / aeoHeatmap.length) * 100);

  const allCells = aeoHeatmap.flatMap((r) => AEO_ENGINES.map((e) => r[e]));
  const nonNone = allCells.filter((v) => v !== "none");
  const positives = nonNone.filter((v) => v === "positive");
  const positiveRate = nonNone.length === 0
    ? 0
    : Math.round((positives.length / nonNone.length) * 100);

  const ratingDelta = summary.avgRating - summary.avgRatingPrev;
  const reviewDelta = summary.newReviewsThisMonth - summary.newReviewsPrev;
  const mentionDelta = mentionRate - summary.aeoMentionRatePrev;
  const positiveDelta = positiveRate - summary.aeoPositiveRatePrev;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <KPICard
          title="전체 평균 평점"
          value={summary.avgRating.toFixed(2)}
          delta={withSign(ratingDelta, "", 2)}
          deltaLabel="전월 대비"
          direction={ratingDelta < 0 ? "down" : "up"}
          goodWhen="up"
        />
        <KPICard
          title="최저 평점 플랫폼"
          value={lowest.platform}
          delta={`${lowest.rating.toFixed(1)}점`}
          deltaLabel="전월 +0.1"
          direction="up"
        />
        <KPICard
          title="이번 달 신규 리뷰"
          value={`${summary.newReviewsThisMonth}건`}
          delta={withSign(reviewDelta, "건", 0)}
          deltaLabel="전월 대비"
          direction={reviewDelta > 0 ? "up" : "down"}
        />
        <KPICard
          title="AEO 언급률"
          value={`${mentionRate}%`}
          delta={withSign(mentionDelta, "%p", 0)}
          deltaLabel="전월 대비"
          direction={mentionDelta > 0 ? "up" : "down"}
          sub="조사 쿼리 × 3 엔진 기준"
        />
        <KPICard
          title="긍정 맥락 비율"
          value={`${positiveRate}%`}
          delta={withSign(positiveDelta, "%p", 0)}
          deltaLabel="전월 대비"
          direction={positiveDelta > 0 ? "up" : "down"}
        />
      </div>

      <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="플랫폼별 평균 평점 추이" sub={`${periodSub} · 평판 변화 추적`} height={300}>
          <RatingTrendLine data={ratings} />
        </ChartCard>
        <ChartCard title="리뷰 키워드 빈도" sub="긍정 / 부정 구분" height={300}>
          <ReviewKeywords data={reviewKeywords} />
        </ChartCard>
      </div>

      <div className="hidden md:grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <ChartCard
            title="AEO 히트맵 — 쿼리 × AI 엔진"
            sub="브랜드 노출 현황 (긍정·중립·미노출)"
            height={300}
          >
            <AeoHeatmap data={aeoHeatmap} />
          </ChartCard>
        </div>
        <div className="lg:col-span-2 flex flex-col gap-4">
          <ChartCard title="AEO 주간 언급률 추이" sub="브랜드 개선 활동 효과" height={140}>
            <AeoWeeklyLine data={aeoWeekly.slice(-13)} />
          </ChartCard>
          <div>
            <SectionLabel>AI 인사이트</SectionLabel>
            <InsightPanel insights={view4Insights()} />
          </div>
        </div>
      </div>
    </div>
  );
}
