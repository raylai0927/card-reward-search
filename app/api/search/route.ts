// GET /api/search?q=全聯&cards=richart,cube,daway&amount=1000&holiday=0
// 後端版搜尋：給商家關鍵字與卡包，回傳排序後的回饋選項。
// 之後做 App、LINE Bot 或記帳整合時，都可以共用這支 API。
import { NextRequest, NextResponse } from "next/server";
import {
  ALL_MERCHANTS, CARDS, DATA_DATE, getOptions, scoreMerchant, todayTaipei,
  type CardId,
} from "@/lib/data";

const KNOWN = new Set(CARDS.map((c) => c.id));

export function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const q = (params.get("q") ?? "").trim();
  if (!q) {
    return NextResponse.json(
      { error: "缺少 q 參數，例如 /api/search?q=全聯" },
      { status: 400 },
    );
  }
  const cardsParam = params.get("cards");
  const cardIds = (cardsParam ? cardsParam.split(",") : [...KNOWN])
    .map((s) => s.trim())
    .filter((id): id is CardId => KNOWN.has(id as CardId));
  const amount = Math.max(0, Number(params.get("amount")) || 1000);
  const today = todayTaipei();
  const holidayParam = params.get("holiday");
  const holiday = holidayParam === null
    ? today.getDay() === 0 || today.getDay() === 6
    : holidayParam === "1";

  const ranked = ALL_MERCHANTS
    .map((m) => ({ m, s: scoreMerchant(m, q) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 5);

  const wallet = cardIds.map((cardId) => ({ cardId, settings: {} }));
  return NextResponse.json({
    dataDate: DATA_DATE,
    query: q,
    amount,
    holiday,
    results: ranked.map(({ m }) => ({
      merchant: m[0],
      category: m[1],
      note: m[4],
      options: getOptions(m, { wallet, holiday, today }).map((o) => ({
        cardId: o.cardId,
        plan: o.plan,
        rate: o.rate,
        pay: o.pay,
        payType: o.payType,
        note: o.note,
        estimatedReward: Math.round((amount * o.rate) / 100),
        expiresSoon: o.expiresSoon ?? null,
        upcoming: o.upcoming ?? null,
      })),
    })),
  });
}
