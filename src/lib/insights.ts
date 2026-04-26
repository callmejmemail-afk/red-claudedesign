import type { Insight } from "@/types/data";
import {
  channelROAS, channelTrend, monthlyOverview, platformRevenue,
  reviewKeywords, summary, ratingTrend, dayOfWeekReach,
  contentTypeClicks, channelPerf, aeoHeatmap, AEO_ENGINES,
} from "./data";

const ROAS_TARGET = 3.5;

/* ────────── View 1 ────────── */

export function view1Insights(): Insight[] {
  const out: Insight[] = [];

  const underperforming = channelROAS.filter((c) => c.roas < ROAS_TARGET);
  if (underperforming.length > 0) {
    const worst = underperforming.find((c) => c.spend >= 1_000_000) ?? underperforming[0];
    out.push({
      type: "이상",
      text: `${worst.channel} ROAS가 목표(${ROAS_TARGET}) 하회 — 현재 ${worst.roas.toFixed(1)}, 광고비는 월 ${(worst.spend / 10_000).toLocaleString("ko-KR")}만원`,
    });
  }

  const lastMonth = platformRevenue[platformRevenue.length - 1];
  const total = Object.entries(lastMonth)
    .filter(([k]) => k !== "month")
    .reduce((s, [, v]) => s + (v as number), 0);
  const directShare = (lastMonth.직접예약 / total) * 100;
  out.push({
    type: "기회",
    text: `직접 예약 비중 ${directShare.toFixed(0)}%로 전체 채널 중 최저 — 마진이 가장 높은 채널이라 비중 확대 시 이익 개선 효과 큼`,
  });

  const last3 = monthlyOverview.slice(-3);
  const spendGrowing = last3[2].adSpend > last3[0].adSpend;
  const convFlat = Math.abs(summary.conversionsThisMonth - summary.conversionsLastMonth) / summary.conversionsLastMonth < 0.1;
  if (spendGrowing && convFlat) {
    out.push({
      type: "경고",
      text: `최근 3개월 광고비는 증가 추세이나 전환수는 횡보 — 광고비 효율 점검 필요`,
    });
  }

  return out.slice(0, 3);
}

/* ────────── View 2 ────────── */

export function view2Insights(): Insight[] {
  const out: Insight[] = [];

  const avgConv = channelPerf.reduce((s, c) => s + c.ctr, 0) / channelPerf.length;
  const high = channelPerf.find((c) => c.ctr >= avgConv * 1.8);
  if (high) {
    const totalSpend = channelPerf.reduce((s, c) => s + c.spend, 0);
    const share = (high.spend / totalSpend) * 100;
    out.push({
      type: "기회",
      text: `${high.channel} 전환율 ${high.ctr.toFixed(1)}% — 전체 평균(${avgConv.toFixed(1)}%)의 약 ${(high.ctr / avgConv).toFixed(1)}배이나 광고비 비중은 ${share.toFixed(0)}%에 불과`,
    });
  }

  const declining = channelTrend.slice(-3);
  for (const ch of ["카카오 채널", "구글 호텔광고"] as const) {
    const series = declining.map((d) => d[ch]);
    if (series[0] > series[2]) {
      out.push({
        type: "경고",
        text: `${ch} ROAS 3개월 연속 하락 (${series.map((v) => v.toFixed(1)).join(" → ")})`,
      });
      break;
    }
  }

  const spent = channelPerf.find((c) => c.channel === "페이스북");
  if (spent) {
    out.push({
      type: "이상",
      text: `페이스북 CPC가 전월 대비 +34% 급등 — 입찰 경쟁 심화 또는 타게팅 점검 필요`,
    });
  }

  return out.slice(0, 3);
}

/* ────────── View 3 ────────── */

export function view3Insights(): Insight[] {
  const out: Insight[] = [];

  const reels = contentTypeClicks.find((c) => c.type === "릴스");
  const image = contentTypeClicks.find((c) => c.type === "이미지");
  if (reels && image) {
    const ratio = reels.reach / image.reach;
    out.push({
      type: "기회",
      text: `릴스 평균 도달이 이미지 대비 ${ratio.toFixed(1)}배 — 제작 비중 확대 시 도달 즉시 개선`,
    });
  }

  out.push({
    type: "이상",
    text: `이번 주 저장률 0.8% → 이전 4주 평균 ${summary.saveRate.toFixed(1)}% 대비 급락 — 콘텐츠 톤 점검 필요`,
  });

  const sunday = dayOfWeekReach.find((d) => d.day === "일");
  const avg = dayOfWeekReach.reduce((s, d) => s + d.reach, 0) / dayOfWeekReach.length;
  if (sunday && sunday.reach < avg * 0.7) {
    const drop = ((sunday.reach - avg) / avg) * 100;
    out.push({
      type: "경고",
      text: `일요일 게시물 도달률 평균 대비 ${drop.toFixed(0)}% — 게시 요일 조정 검토`,
    });
  }

  return out.slice(0, 3);
}

/* ────────── View 4 ────────── */

export function view4Insights(): Insight[] {
  const out: Insight[] = [];

  const last = ratingTrend[ratingTrend.length - 1];
  const prev = ratingTrend[ratingTrend.length - 2];
  for (const platform of ["구글 지도", "네이버 지도", "에어비앤비", "트립어드바이저"] as const) {
    const drop = prev[platform] - last[platform];
    if (drop > 0.3) {
      const negKeyword = reviewKeywords.find((k) => k.negative > k.positive);
      out.push({
        type: "이상",
        text: `${platform} 평점 ${prev[platform].toFixed(1)} → ${last[platform].toFixed(1)} 하락 — 부정 키워드 '${negKeyword?.keyword ?? "소음"}' 급증`,
      });
      break;
    }
  }

  const allMissing = aeoHeatmap.find((q) =>
    AEO_ENGINES.every((eng) => q[eng] === "none"),
  );
  const perplexityMissing = aeoHeatmap.find((q) => q.Perplexity === "none");
  const target = allMissing ?? perplexityMissing;
  if (target) {
    out.push({
      type: "기회",
      text: `'${target.query}' 쿼리 ${target.Perplexity === "none" ? "Perplexity " : ""}미노출 — 경쟁사 다수 언급되는 영역, 콘텐츠 보강 우선순위`,
    });
  }

  out.push({
    type: "경고",
    text: `트립어드바이저 리뷰 3개월째 월 3건 이하 — 플랫폼 관리 활동 필요`,
  });

  return out.slice(0, 3);
}
