import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "홈즈 레드 명동 마케팅 성과 대시보드",
  description: "Holmes Red Myeongdong — Marketing Analytics Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="bg-bg text-brand-black antialiased">{children}</body>
    </html>
  );
}
