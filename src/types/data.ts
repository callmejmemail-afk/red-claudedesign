// Types match the Supabase schema in PRD §3 — fixtures in lib/data.ts conform.

export type ChannelPerformanceRow = {
  date: string;
  channel: string;
  ad_spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  revenue: number;
};

export type SnsContentRow = {
  date: string;
  platform: "instagram" | "facebook";
  content_type: "이미지" | "릴스" | "스토리" | "캐러셀";
  reach: number;
  likes: number;
  saves: number;
  comments: number;
  booking_clicks: number;
};

export type ReservationRow = {
  date: string;
  platform: string;
  reservations: number;
  revenue: number;
  avg_price: number;
  occupancy_rate: number;
};

export type ReviewRow = {
  date: string;
  platform: string;
  rating: number;
  review_text: string;
  keywords: string[];
};

export type AeoTrackingRow = {
  week: string;
  query: string;
  ai_engine: "ChatGPT" | "Perplexity" | "Google SGE";
  mentioned: boolean;
  context_tone: "positive" | "neutral" | "negative" | null;
  rank_in_answer: number | null;
  competitor_mentioned: string[];
};

export type Insight = {
  type: "이상" | "기회" | "경고";
  text: string;
};
