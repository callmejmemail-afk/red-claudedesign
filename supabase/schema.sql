-- Holmes Red Dashboard — Supabase schema
-- Aligns with PRD §3. Apply via Supabase SQL editor or:
--   supabase db reset && supabase db push

-- Required for gen_random_uuid()
create extension if not exists "pgcrypto";

-- ─────────────── 1. channel_performance ───────────────
create table if not exists channel_performance (
  id            uuid primary key default gen_random_uuid(),
  date          date     not null,
  channel       varchar  not null,
  ad_spend      numeric  not null,
  impressions   integer  not null,
  clicks        integer  not null,
  conversions   integer  not null,
  revenue       numeric  not null
);

create index if not exists channel_perf_date_idx    on channel_performance (date desc);
create index if not exists channel_perf_channel_idx on channel_performance (channel);

-- ─────────────── 2. sns_content ───────────────
create table if not exists sns_content (
  id              uuid primary key default gen_random_uuid(),
  date            date     not null,
  platform        varchar  not null,  -- instagram | facebook
  content_type    varchar  not null,  -- 이미지 | 릴스 | 스토리 | 캐러셀
  reach           integer  not null,
  likes           integer  not null,
  saves           integer  not null,
  comments        integer  not null,
  booking_clicks  integer  not null
);

create index if not exists sns_content_date_idx on sns_content (date desc);

-- ─────────────── 3. reservation ───────────────
create table if not exists reservation (
  id              uuid primary key default gen_random_uuid(),
  date            date     not null,
  platform        varchar  not null,
  reservations    integer  not null,
  revenue         numeric  not null,
  avg_price       numeric  not null,
  occupancy_rate  numeric  not null  -- 0.0 ~ 1.0
);

create index if not exists reservation_date_idx     on reservation (date desc);
create index if not exists reservation_platform_idx on reservation (platform);

-- ─────────────── 4. review ───────────────
create table if not exists review (
  id            uuid primary key default gen_random_uuid(),
  date          date     not null,
  platform      varchar  not null,
  rating        numeric  not null,  -- 1.0 ~ 5.0
  review_text   text     not null,
  keywords      text[]   not null
);

create index if not exists review_date_idx     on review (date desc);
create index if not exists review_platform_idx on review (platform);

-- ─────────────── 5. aeo_tracking ───────────────
create table if not exists aeo_tracking (
  id                    uuid primary key default gen_random_uuid(),
  week                  date     not null,           -- Monday of the survey week
  query                 varchar  not null,
  ai_engine             varchar  not null,           -- ChatGPT | Perplexity | Google SGE
  mentioned             boolean  not null,
  context_tone          varchar,                     -- positive | neutral | negative | null
  rank_in_answer        integer,                     -- null when not mentioned
  competitor_mentioned  text[]
);

create index if not exists aeo_tracking_week_idx  on aeo_tracking (week);
create index if not exists aeo_tracking_query_idx on aeo_tracking (query);

-- ─────────────── Notes ───────────────
-- Seed CSVs in ./seed/. Import via Supabase Studio (Table → Import data from CSV)
-- or psql:
--   \copy channel_performance (date, channel, ad_spend, impressions, clicks, conversions, revenue)
--     from 'seed/channel_performance.csv' with (format csv, header true);
-- (omit the id column from the column list — DB defaults to gen_random_uuid)
