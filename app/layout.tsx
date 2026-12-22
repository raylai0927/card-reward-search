import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "刷卡回饋搜尋｜刷哪張回饋最高？",
  description:
    "搜尋商家或通路，只從你持有的信用卡卡包裡挑回饋最高的卡，告訴你要切哪個方案、用什麼支付。收錄 23 張台灣主要信用卡，資料標來源與查證日期。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <body>{children}</body>
    </html>
  );
}
