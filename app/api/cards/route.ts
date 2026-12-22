// GET /api/cards — 後端供出卡片目錄（示範前後端分離）。
// 前端目前直接 import lib/data.ts；之後資料改放資料庫時，
// 只要讓這支 API 改讀 DB、前端改 fetch 這支，UI 不用動。
import { NextResponse } from "next/server";
import { CARDS, DATA_DATE } from "@/lib/data";

export function GET() {
  return NextResponse.json({
    dataDate: DATA_DATE,
    count: CARDS.length,
    cards: CARDS.map((c) => ({
      id: c.id,
      bank: c.bank,
      name: c.name,
      rewardForm: c.rewardForm,
      headline: c.headline,
      period: c.period,
      sourceLabel: c.sourceLabel,
      sourceUrl: c.sourceUrl,
      settingDefs: c.settingDefs,
    })),
  });
}
