import { palette } from "@/lib/tokens";
import { AEO_ENGINES, type AeoTone } from "@/lib/data";

type Row = {
  query: string;
  ChatGPT: AeoTone;
  Perplexity: AeoTone;
  "Google SGE": AeoTone;
};

const TONE_BG: Record<AeoTone, string> = {
  positive: "#DCFCE7",
  neutral:  "#FEF9C3",
  negative: "#FEE2E2",
  none:     "#F3F4F6",
};

const TONE_TEXT: Record<AeoTone, string> = {
  positive: palette.success,
  neutral:  palette.warning,
  negative: palette.danger,
  none:     palette.muted,
};

const TONE_GLYPH: Record<AeoTone, string> = {
  positive: "●",
  neutral:  "◐",
  negative: "●",
  none:     "○",
};

const TONE_LABEL: Record<AeoTone, string> = {
  positive: "긍정",
  neutral:  "중립",
  negative: "부정",
  none:     "미노출",
};

export function AeoHeatmap({ data }: { data: Row[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr>
            <th className="text-left px-2.5 py-1.5 text-muted font-semibold text-[11px]">
              검색 쿼리
            </th>
            {AEO_ENGINES.map((e) => (
              <th
                key={e}
                className="px-3 py-1.5 text-muted font-semibold text-[11px] text-center"
              >
                {e}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-t border-border">
              <td className="px-2.5 py-2 text-brand-black whitespace-nowrap">{row.query}</td>
              {AEO_ENGINES.map((e) => {
                const tone = row[e] as AeoTone;
                return (
                  <td key={e} className="px-3 py-1.5 text-center">
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                      style={{ background: TONE_BG[tone], color: TONE_TEXT[tone] }}
                    >
                      {TONE_GLYPH[tone]} {TONE_LABEL[tone]}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
