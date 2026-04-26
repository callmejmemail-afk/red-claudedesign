/**
 * Query layer — single swap point between fixtures and Supabase.
 *
 * Current state: all functions return chart-shaped fixtures from lib/data.
 * To go live with Supabase:
 *   1. Run web/supabase/schema.sql in your Supabase project
 *   2. Import web/supabase/seed/*.csv via Studio or psql \copy
 *   3. Set NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local
 *   4. Replace each TODO block below with a real query
 *
 * Each function falls back to fixtures when Supabase is not configured, so
 * the dashboard always renders. Pages call these via `await` and Next.js
 * caches results per request automatically.
 */

import { isSupabaseConfigured } from "./supabase";
import * as fx from "./data";

// ────────────── View 1 ──────────────

export async function getMonthlyOverview(months: number) {
  if (!isSupabaseConfigured()) return fx.monthlyOverview.slice(-months);
  // TODO(supabase):
  //   select date_trunc('month', date) as m, sum(ad_spend), sum(revenue)
  //   from channel_performance
  //   where date >= now() - interval ${months} month
  //   group by m order by m;
  return fx.monthlyOverview.slice(-months);
}

export async function getChannelROAS() {
  if (!isSupabaseConfigured()) return fx.channelROAS;
  // TODO(supabase):
  //   select channel, sum(ad_spend), sum(revenue), sum(conversions)
  //   from channel_performance
  //   group by channel
  //   then compute roas = sum(revenue) / sum(ad_spend)
  return fx.channelROAS;
}

export async function getPlatformRevenue(months: number) {
  if (!isSupabaseConfigured()) return fx.platformRevenue.slice(-months);
  // TODO(supabase):
  //   select date_trunc('month', date) as m, platform, sum(revenue)
  //   from reservation
  //   where date >= now() - interval ${months} month
  //   group by m, platform; pivot in JS
  return fx.platformRevenue.slice(-months);
}

// ────────────── View 2 ──────────────

export async function getChannelPerf() {
  if (!isSupabaseConfigured()) return fx.channelPerf;
  return fx.channelPerf;
}

export async function getChannelTrend(months: number) {
  if (!isSupabaseConfigured()) return fx.channelTrend.slice(-months);
  return fx.channelTrend.slice(-months);
}

export async function getScatterData() {
  if (!isSupabaseConfigured()) return fx.scatterData;
  return fx.scatterData;
}

// ────────────── View 3 ──────────────

export async function getContentTypeClicks() {
  if (!isSupabaseConfigured()) return fx.contentTypeClicks;
  return fx.contentTypeClicks;
}

export async function getFollowerTrend(months: number) {
  if (!isSupabaseConfigured()) return fx.followerTrend.slice(-months);
  return fx.followerTrend.slice(-months);
}

export async function getDayOfWeekReach() {
  if (!isSupabaseConfigured()) return fx.dayOfWeekReach;
  return fx.dayOfWeekReach;
}

export async function getContentSaves(months: number) {
  if (!isSupabaseConfigured()) return fx.contentSaves.slice(-months);
  return fx.contentSaves.slice(-months);
}

// ────────────── View 4 ──────────────

export async function getRatingTrend(months: number) {
  if (!isSupabaseConfigured()) return fx.ratingTrend.slice(-months);
  return fx.ratingTrend.slice(-months);
}

export async function getReviewKeywords() {
  if (!isSupabaseConfigured()) return fx.reviewKeywords;
  return fx.reviewKeywords;
}

export async function getAeoHeatmap() {
  if (!isSupabaseConfigured()) return fx.aeoHeatmap;
  return fx.aeoHeatmap;
}

export async function getAeoWeekly() {
  if (!isSupabaseConfigured()) return fx.aeoWeekly;
  return fx.aeoWeekly;
}

export async function getSummary() {
  if (!isSupabaseConfigured()) return fx.summary;
  return fx.summary;
}
