// Chart-level fixtures ported from prototype db-data.js.
// When Supabase wiring lands, replace these with server queries; component contracts stay the same.

export const MONTHS = [
  "1월", "2월", "3월", "4월", "5월", "6월",
  "7월", "8월", "9월", "10월", "11월", "12월",
] as const;

// Period filter — months to keep (trailing).
export const PERIODS = ["이번 달", "최근 3개월", "최근 6개월", "올해"] as const;
export type Period = (typeof PERIODS)[number];

const PERIOD_MONTHS: Record<Period, number> = {
  "이번 달": 1,
  "최근 3개월": 3,
  "최근 6개월": 6,
  "올해": 12,
};

export function parsePeriod(s: string | undefined): { period: Period; n: number } {
  const period = (s as Period) && PERIODS.includes(s as Period) ? (s as Period) : "올해";
  return { period, n: PERIOD_MONTHS[period] };
}

const SEASON = [0.75, 0.78, 1.35, 1.42, 1.38, 0.92, 0.88, 0.90, 1.38, 1.45, 1.35, 0.82];

/* ────────── View 1 ────────── */

export const monthlyOverview = MONTHS.map((m, i) => ({
  month: m,
  adSpend: Math.round((5_800_000 * SEASON[i]) / 100_000) * 100_000,
  revenue: Math.round((5_800_000 * SEASON[i] * 4.2) / 100_000) * 100_000,
}));

export const channelROAS = [
  { channel: "네이버 예약",          roas: 12.4, spend:   500_000, conversions: 124 },
  { channel: "네이버 스마트플레이스", roas:  8.2, spend:   600_000, conversions:  98 },
  { channel: "블로그",                roas:  4.6, spend:   300_000, conversions:  31 },
  { channel: "인스타그램",            roas:  3.8, spend: 1_200_000, conversions:  89 },
  { channel: "구글 호텔광고",         roas:  2.8, spend: 1_500_000, conversions:  76 },
  { channel: "페이스북",              roas:  2.9, spend:   800_000, conversions:  45 },
  { channel: "카카오 채널",           roas:  2.4, spend:   400_000, conversions:  24 },
  { channel: "유튜브",                roas:  1.8, spend:   900_000, conversions:  18 },
];

export const platformRevenue = MONTHS.map((m, i) => ({
  month: m,
  직접예약:   Math.round(9_600_000 * SEASON[i] * 0.12),
  야놀자:     Math.round(9_600_000 * SEASON[i] * 0.28),
  여기어때:   Math.round(9_600_000 * SEASON[i] * 0.22),
  에어비앤비: Math.round(9_600_000 * SEASON[i] * 0.18),
  부킹닷컴:   Math.round(9_600_000 * SEASON[i] * 0.13),
  익스피디아: Math.round(9_600_000 * SEASON[i] * 0.07),
}));

export const PLATFORM_KEYS = [
  "직접예약", "야놀자", "여기어때", "에어비앤비", "부킹닷컴", "익스피디아",
] as const;

/* ────────── View 2 ────────── */

export const channelPerf = [
  { channel: "인스타그램",            spend: 1_200_000, conversions:  89, ctr: 3.2 },
  { channel: "페이스북",              spend:   800_000, conversions:  45, ctr: 2.1 },
  { channel: "네이버 스마트플레이스", spend:   600_000, conversions:  98, ctr: 5.8 },
  { channel: "네이버 예약",           spend:   500_000, conversions: 124, ctr: 8.2 },
  { channel: "구글 호텔광고",         spend: 1_500_000, conversions:  76, ctr: 4.1 },
  { channel: "카카오 채널",           spend:   400_000, conversions:  24, ctr: 1.9 },
  { channel: "블로그",                spend:   300_000, conversions:  31, ctr: 2.8 },
  { channel: "유튜브",                spend:   900_000, conversions:  18, ctr: 1.2 },
];

export const channelTrend = MONTHS.map((m, i) => ({
  month: m,
  "네이버 예약":   parseFloat((7.8 + i * 0.1 + Math.sin(i) * 0.3).toFixed(1)),
  "인스타그램":    parseFloat((3.1 + Math.sin(i * 0.8) * 0.4).toFixed(1)),
  "구글 호텔광고": parseFloat((4.5 - i * 0.06 + Math.cos(i) * 0.2).toFixed(1)),
  "카카오 채널":   parseFloat((2.8 - i * 0.08).toFixed(1)),
}));

export const scatterData = channelROAS.map((c) => ({
  channel: c.channel,
  spend: c.spend,
  roas: c.roas,
  z: Math.round(Math.sqrt(c.spend) / 6),
}));

/* ────────── View 3 ────────── */

export const contentTypeClicks = [
  { type: "릴스",    avgClicks: 42, reach: 28_400 },
  { type: "캐러셀",  avgClicks: 28, reach: 14_200 },
  { type: "이미지",  avgClicks: 18, reach:  9_100 },
  { type: "스토리",  avgClicks: 12, reach: 22_000 },
];

export const followerTrend = MONTHS.map((m, i) => {
  const instaJitter = [0, 80, -40, 120, 200, -30, 60, 90, 180, 240, 300, 20];
  const fbJitter    = [0, 20, -10,  40,  60, -15, 25, 35,  70,  90, 110, 10];
  return {
    month: m,
    인스타그램: 12_400 + i * 320 + instaJitter[i],
    페이스북:   4_800 + i * 55 + fbJitter[i],
  };
});

export const dayOfWeekReach = [
  { day: "월", reach:  8_200 },
  { day: "화", reach:  8_800 },
  { day: "수", reach:  9_400 },
  { day: "목", reach: 10_200 },
  { day: "금", reach: 13_800 },
  { day: "토", reach: 18_200 },
  { day: "일", reach: 10_800 },
];

export const contentSaves = MONTHS.map((m, i) => ({
  month: m,
  이미지: Math.round(120 * SEASON[i]),
  릴스:   Math.round(280 * SEASON[i]),
  스토리: Math.round( 60 * SEASON[i]),
  캐러셀: Math.round(180 * SEASON[i]),
}));

export const CONTENT_TYPES = ["이미지", "릴스", "스토리", "캐러셀"] as const;

/* ────────── View 4 ────────── */

export const ratingTrend = MONTHS.map((m, i) => ({
  month: m,
  "네이버 지도":    parseFloat((4.4 + Math.sin(i * 0.5) * 0.1).toFixed(2)),
  "구글 지도":      parseFloat((4.6 - (i >= 9 ? 0.4 : 0) + Math.sin(i) * 0.04).toFixed(2)),
  "에어비앤비":     parseFloat((4.65 + Math.sin(i * 0.3) * 0.05).toFixed(2)),
  "트립어드바이저": parseFloat((4.2 + Math.sin(i * 0.4) * 0.08).toFixed(2)),
}));

export const REVIEW_PLATFORMS = [
  "네이버 지도", "구글 지도", "에어비앤비", "트립어드바이저",
] as const;

export const reviewKeywords = [
  { keyword: "위치",      positive: 142, negative:  8 },
  { keyword: "청결도",    positive: 128, negative: 24 },
  { keyword: "직원 친절", positive: 118, negative: 12 },
  { keyword: "인테리어",  positive:  96, negative:  6 },
  { keyword: "조식",      positive:  88, negative: 18 },
  { keyword: "가격",      positive:  72, negative: 32 },
  { keyword: "주차",      positive:  22, negative: 42 },
  { keyword: "소음",      positive:  14, negative: 68 },
];

export const AEO_ENGINES = ["ChatGPT", "Perplexity", "Google SGE"] as const;
export type AeoTone = "positive" | "neutral" | "negative" | "none";

export const aeoHeatmap: Array<{
  query: string;
  ChatGPT: AeoTone;
  Perplexity: AeoTone;
  "Google SGE": AeoTone;
}> = [
  { query: "명동 호텔 추천",      ChatGPT: "positive", Perplexity: "positive", "Google SGE": "neutral"  },
  { query: "명동 럭셔리 호텔",    ChatGPT: "neutral",  Perplexity: "positive", "Google SGE": "none"     },
  { query: "명동 커플 숙소",      ChatGPT: "none",     Perplexity: "none",     "Google SGE": "none"     },
  { query: "서울 부티크 호텔",    ChatGPT: "positive", Perplexity: "positive", "Google SGE": "positive" },
  { query: "명동 위치 좋은 호텔", ChatGPT: "neutral",  Perplexity: "positive", "Google SGE": "neutral"  },
  { query: "명동 가성비 호텔",    ChatGPT: "none",     Perplexity: "neutral",  "Google SGE": "none"     },
  { query: "서울 명동 숙박",      ChatGPT: "positive", Perplexity: "positive", "Google SGE": "none"     },
  { query: "명동 신혼여행 호텔",  ChatGPT: "none",     Perplexity: "positive", "Google SGE": "neutral"  },
];

export const aeoWeekly = Array.from({ length: 26 }, (_, i) => ({
  week: `${i + 1}주`,
  rate: parseFloat((20 + i * 1.35 + Math.sin(i * 0.5) * 4).toFixed(1)),
}));

/* ────────── KPI summary values ────────── */

const totalSpend = monthlyOverview.reduce((s, m) => s + m.adSpend, 0);
const totalRevenue = monthlyOverview.reduce((s, m) => s + m.revenue, 0);
const totalConversions = channelROAS.reduce((s, c) => s + c.conversions, 0);
const lastMonthSpend = monthlyOverview[11].adSpend;
const prevMonthSpend = monthlyOverview[10].adSpend;
const lastMonthRevenue = monthlyOverview[11].revenue;
const prevMonthRevenue = monthlyOverview[10].revenue;

export const summary = {
  totalSpend,
  totalRevenue,
  totalRoas: parseFloat((totalRevenue / totalSpend).toFixed(1)),
  totalConversions,
  occupancyRate: 78.4,           // PRD example value
  occupancyDeltaYoY: 4.2,        // pp YoY
  lastMonthSpend,
  prevMonthSpend,
  lastMonthRevenue,
  prevMonthRevenue,
  conversionsThisMonth: 287,
  conversionsLastMonth: 264,
  // View 3
  followersInsta: followerTrend[11].인스타그램,
  followersInstaPrev: followerTrend[10].인스타그램,
  avgBookingClicksPerPost: 24,
  avgBookingClicksPerPostPrev: 21,
  reelsAvgReach: contentTypeClicks[0].reach,
  imageAvgReach: contentTypeClicks[2].reach,
  saveRate: 2.1,
  saveRatePrev: 1.8,
  // View 4
  avgRating: 4.45,
  avgRatingPrev: 4.5,
  newReviewsThisMonth: 86,
  newReviewsPrev: 72,
  aeoMentionRate: 88,        // matches computed value from heatmap
  aeoMentionRatePrev: 76,    // realistic +12pp month-over-month
  aeoPositiveRate: 62,
  aeoPositiveRatePrev: 58,
};
