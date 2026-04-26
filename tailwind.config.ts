import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#C8102E",
          black: "#1A1A1A",
        },
        surface: "#FFFFFF",
        bg: "#F8F8F8",
        muted: "#6B7280",
        success: "#16A34A",
        danger: "#DC2626",
        warning: "#D97706",
        border: "#E5E7EB",
        insight: "#FFF7F7",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "Apple SD Gothic Neo",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06)",
        header: "0 2px 8px rgba(0,0,0,0.3)",
        bar: "0 1px 3px rgba(0,0,0,0.04)",
      },
      letterSpacing: {
        tightish: "-0.01em",
        wideish: "0.02em",
        wider2: "0.04em",
        widest2: "0.06em",
      },
      maxWidth: {
        dash: "1440px",
      },
    },
  },
  plugins: [],
};
export default config;
