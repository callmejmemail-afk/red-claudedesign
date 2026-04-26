export function fmtWon(n: number): string {
  if (n >= 100_000_000) return `₩${(n / 100_000_000).toFixed(1)}억`;
  if (n >= 10_000) return `₩${Math.round(n / 10_000).toLocaleString("ko-KR")}만`;
  return `₩${n.toLocaleString("ko-KR")}`;
}

export function fmtWonExact(n: number): string {
  return `₩${n.toLocaleString("ko-KR")}`;
}

export function fmtNum(n: number): string {
  return n.toLocaleString("ko-KR");
}

export function fmtPct(n: number, digits = 1): string {
  return `${n.toFixed(digits)}%`;
}

export function fmtRoas(n: number): string {
  return n.toFixed(1);
}

export function deltaPct(curr: number, prev: number): number {
  if (prev === 0) return 0;
  return ((curr - prev) / prev) * 100;
}

export function direction(delta: number): "up" | "down" | "flat" {
  if (delta > 0.1) return "up";
  if (delta < -0.1) return "down";
  return "flat";
}

// Always-signed delta string. Negative auto-includes "-".
// withSign(12.4, "%") → "+12.4%"   withSign(-0.05) → "-0.05"
export function withSign(n: number, suffix = "", digits = 1): string {
  const abs = Math.abs(n);
  const formatted = digits === 0 ? Math.round(abs).toString() : abs.toFixed(digits);
  const sign = n > 0 ? "+" : n < 0 ? "−" : "";
  return `${sign}${formatted}${suffix}`;
}

// Compact axis tick (₩-less): K/M for thousands/millions
export function tickK(v: number): string {
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(0)}M`;
  if (v >= 1_000) return `${v / 1_000}K`;
  return String(v);
}

// Channel name shortener for tight axis labels
const CHANNEL_SHORT: Record<string, string> = {
  "네이버 스마트플레이스": "네이버 SP",
  "구글 호텔광고": "구글 호텔",
  "카카오 채널": "카카오",
};
export function shortenChannel(s: string): string {
  return CHANNEL_SHORT[s] ?? s;
}
