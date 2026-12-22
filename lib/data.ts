// 卡片目錄與回饋規則引擎。
// 資料查證日：2026-12-23（傳說對決卡於 2026-12-23 補查證）。來源：各銀行官網權益頁、國泰世華 2026-12-22 權益通知信、
// CardRank 查核頁（查核日 2026-12-14）交叉核對。優惠期間與生效日寫在每條規則裡，
// 依當日日期自動判斷生效/過期；過期加碼不計入排名並標示。
import { MERCHANTS, type Merchant } from "./merchants";

export type CardId =
  | "richart" | "cube" | "daway" | "ctbc"
  | "unicard" | "liveplus" | "huizuan" | "jcard"
  | "eco" | "dbsAov" | "dawho" | "laidian" | "mobuy"
  | "hsbcSignature" | "jiho" | "momocard" | "ubear" | "sinopacJcb"
  | "pandaj" | "uniopen" | "jkopayCard" | "dual" | "green";

export type Settings = Record<string, string | number | boolean>;

export interface CardInfo {
  id: CardId;
  bank: string;
  name: string;
  color: string;
  colorBg: string;
  rewardForm: string;
  headline: string; // 一句話特色
  period: string; // 權益期間
  sourceLabel: string;
  sourceUrl: string;
  settingDefs: SettingDef[];
}

export interface SettingDef {
  key: string;
  label: string;
  options: { value: string; label: string }[];
  defaultValue: string;
}

export const DATA_DATE = "2026-12-23";

export const CARDS: CardInfo[] = [
  {
    id: "richart", bank: "台新銀行", name: "Richart 卡",
    color: "#1d4ed8", colorBg: "#e3ebfd", rewardForm: "台新 Point",
    headline: "切換刷方案：指定通路 3.3%、台新 Pay 3.8%、Chill刷指定店最高 10%",
    period: "切換刷長期；Chill刷至 2026/12/31",
    sourceLabel: "台新銀行 Richart 權益頁",
    sourceUrl: "https://mkp.taishinbank.com.tw",
    settingDefs: [{
      key: "level", label: "卡友等級", defaultValue: "2",
      options: [
        { value: "2", label: "LEVEL 2（帳戶自扣）" },
        { value: "1", label: "LEVEL 1（上限 1.3%）" },
      ],
    }],
  },
  {
    id: "cube", bank: "國泰世華", name: "CUBE 卡",
    color: "#047857", colorBg: "#dcf2e7", rewardForm: "小樹點",
    headline: "切換權益方案：玩數位/樂饗購/趣旅行最高 3.3%、集精選/台塑家/全支付 2%",
    period: "2027 上半年通路 2027/1/1 起生效",
    sourceLabel: "國泰世華 CUBE 權益頁＋2026-12-22 權益通知信",
    sourceUrl: "https://www.cathaybk.com.tw",
    settingDefs: [{
      key: "level", label: "卡友等級", defaultValue: "2",
      options: [
        { value: "1", label: "Level 1（2%）" },
        { value: "2", label: "Level 2（3%）" },
        { value: "3", label: "Level 3（3.3%）" },
      ],
    }],
  },
  {
    id: "daway", bank: "永豐銀行", name: "DAWAY 卡",
    color: "#00a300", colorBg: "#e2f6d9", rewardForm: "LINE POINTS",
    headline: "LINE Pay 綁卡 2%（海外 4%），免切換",
    period: "加碼至 2026/12/31",
    sourceLabel: "永豐銀行 DAWAY 權益頁",
    sourceUrl: "https://bank.sinopac.com",
    settingDefs: [],
  },
  {
    id: "ctbc", bank: "中國信託", name: "LINE Pay 卡",
    color: "#d9480f", colorBg: "#fdeadd", rewardForm: "LINE POINTS",
    headline: "國內外一般消費 1% 保底，免切換",
    period: "至 2026/12/31（待公告續期）",
    sourceLabel: "中國信託 LINE Pay 卡權益頁",
    sourceUrl: "https://www.ctbcbank.com",
    settingDefs: [],
  },
  {
    id: "unicard", bank: "玉山銀行", name: "Unicard",
    color: "#7c3aed", colorBg: "#ede9fe", rewardForm: "玉山 e point",
    headline: "百大指定消費：簡單選 3%、任意選 3.5%、UP選 4.5%",
    period: "延長至 2027/6/30",
    sourceLabel: "玉山銀行 Unicard 官網",
    sourceUrl: "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard",
    settingDefs: [{
      key: "plan", label: "百大方案", defaultValue: "simple",
      options: [
        { value: "simple", label: "簡單選（3%）" },
        { value: "any", label: "任意選 8 家（3.5%）" },
        { value: "up", label: "UP選（4.5%）" },
      ],
    }],
  },
  {
    id: "liveplus", bank: "滙豐銀行", name: "Live+ 現金回饋卡",
    color: "#c81e1e", colorBg: "#fde8e8", rewardForm: "現金積點",
    headline: "餐飲/購物/娛樂三大通路 3.88%，一般 0.88%",
    period: "至 2027/3/31",
    sourceLabel: "滙豐銀行 Live+ 官網權益",
    sourceUrl: "https://www.hsbc.com.tw/content/dam/hsbc/tw/docs/credit-cards/offers.pdf",
    settingDefs: [{
      key: "autodebit", label: "自動扣繳任務", defaultValue: "no",
      options: [
        { value: "no", label: "未完成" },
        { value: "yes", label: "已完成（一般消費 +1%）" },
      ],
    }],
  },
  {
    id: "huizuan", bank: "滙豐銀行", name: "匯鑽卡",
    color: "#b45309", colorBg: "#fef3c7", rewardForm: "現金積點",
    headline: "21 家指定通路 3%，集點翻倍最高 6%；一般 1%",
    period: "2026/7/1–2027/6/30",
    sourceLabel: "滙豐銀行匯鑽卡官網",
    sourceUrl: "https://www.hsbc.com.tw/zh-tw/credit-cards/products/cashback-titanium/",
    settingDefs: [{
      key: "flip", label: "翻倍兌換資格", defaultValue: "no",
      options: [
        { value: "no", label: "未達（指定 3%）" },
        { value: "yes", label: "可翻倍（指定 6%）" },
      ],
    }],
  },
  {
    id: "jcard", bank: "台北富邦", name: "J 卡",
    color: "#1e40af", colorBg: "#dbeafe", rewardForm: "現金回饋／LINE POINTS",
    headline: "日韓泰 3% 無上限、實體滿千登錄最高 6%；國內 1%",
    period: "至 2026/12/31",
    sourceLabel: "台北富邦 J 卡官網",
    sourceUrl: "https://www.fubon.com/banking/personal/en/credit_card/all_card/omiyage/omiyage.htm",
    settingDefs: [],
  },
  {
    id: "eco", bank: "星展銀行", name: "eco 永續卡",
    color: "#0f766e", colorBg: "#ccfbf1", rewardForm: "現金積點",
    headline: "國內外 1% 無上限；日韓泰新美歐實體 5%、綠色消費 10%",
    period: "至 2026/12/31",
    sourceLabel: "星展銀行 eco 永續卡官網",
    sourceUrl: "https://www.dbs.com.tw",
    settingDefs: [],
  },
  {
    id: "dbsAov", bank: "星展銀行", name: "傳說對決聯名卡",
    color: "#b91c1c", colorBg: "#fee2e2", rewardForm: "現金積點",
    headline: "生活玩家精選通路 10%（蝦皮/淘寶/外送/串流/遊戲）；日韓泰新美歐實體 5%；一般 1%",
    period: "至 2026/12/31（2027 權益未公布）",
    sourceLabel: "星展銀行傳說對決聯名卡權益頁（2026-12-23 查證）",
    sourceUrl: "https://www.dbs.com.tw",
    settingDefs: [{
      key: "autodebit", label: "星展帳戶自動扣繳", defaultValue: "no",
      options: [
        { value: "no", label: "未設定（國內只剩 0.2%、無加碼）" },
        { value: "yes", label: "已設定（解鎖 10%／5%／一般 1%）" },
      ],
    }],
  },
  {
    id: "dawho", bank: "永豐銀行", name: "DAWHO 現金回饋卡",
    color: "#166534", colorBg: "#dcfce7", rewardForm: "現金回饋",
    headline: "依帳戶等級：國內最高 5%、國外最高 6%（需任務）",
    period: "至 2026/12/31",
    sourceLabel: "永豐銀行 DAWHO 權益頁",
    sourceUrl: "https://bank.sinopac.com",
    settingDefs: [{
      key: "tier", label: "帳戶等級", defaultValue: "basic",
      options: [
        { value: "basic", label: "大大（國內 1%）" },
        { value: "plus1", label: "大戶（國內 3.5%）" },
        { value: "plus2", label: "大戶Plus（國內 5%）" },
      ],
    }],
  },
  {
    id: "laidian", bank: "聯邦銀行", name: "賴點卡",
    color: "#0284c7", colorBg: "#e0f2fe", rewardForm: "LINE POINTS",
    headline: "LINE Pay 綁卡國內 2%（單筆滿 100），一般 1%",
    period: "至 2026/12/31",
    sourceLabel: "聯邦銀行賴點卡活動頁",
    sourceUrl: "https://activity.ubot.com.tw",
    settingDefs: [],
  },
  {
    id: "mobuy", bank: "凱基銀行", name: "魔BUY 卡",
    color: "#4338ca", colorBg: "#e0e7ff", rewardForm: "魔BUY 現金點",
    headline: "行動支付登錄滿額 4%，一般 0.7%",
    period: "至 2026/12/31",
    sourceLabel: "凱基銀行魔BUY 卡官網",
    sourceUrl: "https://www.kgibank.com.tw",
    settingDefs: [],
  },
  {
    id: "hsbcSignature", bank: "滙豐銀行", name: "現金回饋御璽卡",
    color: "#991b1b", colorBg: "#fee2e2", rewardForm: "現金積點",
    headline: "國內 1.22%、海外 2.22% 無上限，免切換保底卡",
    period: "辦法延續至 2027/3/31",
    sourceLabel: "滙豐銀行現金回饋御璽卡官網",
    sourceUrl: "https://www.hsbc.com.tw/zh-tw/credit-cards/products/cashback-signature/",
    settingDefs: [],
  },
  {
    id: "jiho", bank: "聯邦銀行", name: "吉鶴卡",
    color: "#0e7490", colorBg: "#cffafe", rewardForm: "現金回饋",
    headline: "日幣消費 2.5% 無上限，日本行動支付/熱門商店再加碼；國內 1%",
    period: "日本加碼至 2026/12/31",
    sourceLabel: "台灣信用卡指南（整理聯邦官網權益）",
    sourceUrl: "https://twcreditcard.com/card/ubot-jiho/",
    settingDefs: [],
  },
  {
    id: "momocard", bank: "台北富邦", name: "momo 聯名卡",
    color: "#db2777", colorBg: "#fce7f3", rewardForm: "mo幣／現金回饋",
    headline: "momo 通路 3% mo幣，店外一般/海外 1% 現金回饋無上限",
    period: "至 2026/12/31",
    sourceLabel: "台北富邦 momo 卡官網",
    sourceUrl: "https://www.fubon.com/banking/Personal/credit_card/all_card/momo/momo.htm",
    settingDefs: [],
  },
  {
    id: "ubear", bank: "玉山銀行", name: "U Bear 卡",
    color: "#92400e", colorBg: "#fef3c7", rewardForm: "現金回饋",
    headline: "網路消費 3%、指定數位訂閱 10%，一般 1%",
    period: "2026/9/1–2027/2/28",
    sourceLabel: "玉山銀行 U Bear 卡官網",
    sourceUrl: "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/u-bear",
    settingDefs: [],
  },
  {
    id: "sinopacJcb", bank: "永豐銀行", name: "現金回饋 JCB 卡",
    color: "#15803d", colorBg: "#dcfce7", rewardForm: "現金回饋",
    headline: "特選網購/百貨/日本日幣加碼 3%（國內合計 4%、國外 5%）",
    period: "特選加碼至 2027/3/31",
    sourceLabel: "台灣信用卡指南（整理永豐官網權益）",
    sourceUrl: "https://twcreditcard.com/card/sinopac-cashback-jcb/",
    settingDefs: [],
  },
  {
    id: "pandaj", bank: "台灣樂天信用卡", name: "Panda J 卡",
    color: "#be123c", colorBg: "#ffe4e6", rewardForm: "現金回饋（刷卡金）",
    headline: "LINE Pay/街口等指定通路 3%，日韓泰實體 4%",
    period: "至 2026/12/31",
    sourceLabel: "CardRank 日本通路查核頁（查核 2026-12-14）",
    sourceUrl: "https://cardrank.app/channels/japan/",
    settingDefs: [],
  },
  {
    id: "uniopen", bank: "中國信託", name: "uniopen 聯名卡",
    color: "#ea580c", colorBg: "#ffedd5", rewardForm: "OPENPOINT",
    headline: "統一集團 3%（icash Pay＋踩點最高 11%），國內 1%、國外 2%",
    period: "至 2026/12/31",
    sourceLabel: "台灣信用卡指南（整理中信官網權益）",
    sourceUrl: "https://twcreditcard.com/card/ctbc-uniopen/",
    settingDefs: [],
  },
  {
    id: "jkopayCard", bank: "台新銀行", name: "街口聯名卡",
    color: "#c026d3", colorBg: "#fae8ff", rewardForm: "街口幣",
    headline: "精選通路 3.5% 街口幣，一般消費 1% 無上限，繳費最高 2.15%",
    period: "2026/1/1–2027/6/30",
    sourceLabel: "街口支付台新街口聯名卡活動頁",
    sourceUrl: "https://mkt.jkopay.com/en/campaign/jkocard",
    settingDefs: [],
  },
  {
    id: "dual", bank: "永豐銀行", name: "幣倍卡",
    color: "#0369a1", colorBg: "#e0f2fe", rewardForm: "現金回饋",
    headline: "國內 1%、國外 2% 無上限；精選通路再加碼 4%（需資產任務）",
    period: "精選加碼至 2026/12/31",
    sourceLabel: "永豐銀行幣倍卡官網",
    sourceUrl: "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/dual-currency-card.html",
    settingDefs: [{
      key: "asset", label: "精選加碼資格", defaultValue: "no",
      options: [
        { value: "no", label: "未達（無精選加碼）" },
        { value: "yes", label: "已達（資產月均 10 萬/大戶）" },
      ],
    }],
  },
  {
    id: "green", bank: "永豐銀行", name: "現金回饋 Green 卡",
    color: "#65a30d", colorBg: "#ecfccb", rewardForm: "現金回饋",
    headline: "精選綠色通路 5%，國內 1%、國外 2% 無上限",
    period: "至 2026/12/31",
    sourceLabel: "iCard 整理（永豐官網權益，2026-12-18 更新）",
    sourceUrl: "https://assets.icard.ai/card/detail/658e384cc7f1146c85570aca?cid=target%2F5d64bff2d9dea4b00a1a68d9",
    settingDefs: [],
  },
];

export const CARD_BY_ID: Record<CardId, CardInfo> = Object.fromEntries(
  CARDS.map((c) => [c.id, c]),
) as Record<CardId, CardInfo>;

// 額外商家：新卡專屬通路（舊站四張卡用不到、未收錄者）
const EXTRA_MERCHANTS: Merchant[] = [
  ["街口支付合作店家", "一般消費", "linepay", "街口 jkopay 行動支付", "匯鑽卡綁街口支付為指定通路 3%（翻倍 6%）；Unicard 百大含街口支付。街口繳費限綁台新/玉山卡。"],
  ["Tesla 充電 / Gogoro 電池資費", "交通加油", "", "tesla gogoro 特斯拉 充電 電池", "星展 eco 永續卡指定綠色消費最高 10%（加碼上限 500 點/期，至 2026/12/31），限 App 內綁卡全額繳納，第三方支付不算。"],
  ["日本實體店家", "旅遊海外", "rTravel cTravel dawayOverseas", "日本實體 藥妝 唐吉訶德 bic camera", "日本實體消費：J 卡 3% 無上限（滿千登錄最高 6%）、eco 永續 5%（加碼上限 600 點/期）、DAWAY LINE Pay 店 4%。皆需扣 1.5% 國外交易手續費看實質。"],
  ["韓國實體店家", "旅遊海外", "rTravel cTravel dawayOverseas", "韓國實體 首爾 olive young", "韓國實體消費：J 卡 3% 無上限（滿千登錄最高 6%）、eco 永續 5%（加碼上限 600 點/期）。"],
  ["電影院", "餐飲", "linepay", "電影 威秀 國賓 秀泰影城 電影院", "Live+ 娛樂通路 3.88%（MCC 認定）；Unicard 百大含指定影城；永豐 Green 威秀影城為綠色通路 5%。"],
  ["星巴克 / 路易莎咖啡", "手搖飲咖啡", "cFood linepay", "星巴克 starbucks 路易莎 louisa 咖啡", "永豐 Green 綠色餐飲指定通路 5%（加碼上限 300 元/期，至 2026/12/31）。"],
  ["大創 DAISO", "藥妝生活", "linepay", "大創 daiso 日系", "聯邦吉鶴卡國內日系名店 4%（月上限 500 元，指定 23 家以官網清單為準）。"],
  ["捷運（北捷/桃捷/中捷/高捷）", "交通加油", "", "捷運 mrt 台北捷運 桃園捷運 台中捷運 高雄捷運", "永豐 Green 綠色交通含各捷運，最高 5%（加碼上限 300 元/期，至 2026/12/31）。"],
];

export const ALL_MERCHANTS: Merchant[] = [...MERCHANTS, ...EXTRA_MERCHANTS];

export const CATEGORIES = [
  "超商量販", "手搖飲咖啡", "餐飲", "藥妝生活", "百貨購物", "網購數位",
  "訂閱影音", "交通加油", "旅遊海外", "健身營養", "一般消費",
];

export const POPULAR = [
  "全聯福利中心", "7-ELEVEN", "全家便利商店", "50嵐", "蝦皮購物", "麥當勞",
  "屋馬燒肉", "Uber Eats", "台灣高鐵", "中油直營站", "IKEA", "Netflix",
  "ChatGPT", "Agoda", "Trip.com", "日本實體店家", "LINE Pay 一般店家", "一般消費（查不到的店）",
];

// ---------- 日期判斷 ----------
export function todayTaipei(): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
  return new Date(`${parts}T00:00:00`);
}
const D = (s: string) => new Date(`${s}T00:00:00`);
export const CUBE_2027 = D("2027-01-01");
export const EXP_1231 = D("2026-12-31");

export interface Option {
  cardId: CardId;
  plan: string;
  rate: number;
  pay: string;
  payType: "card" | "linepay" | "taishinpay" | "pxpay" | "jkopay";
  note: string;
  expiresSoon?: string; // 例：至 2026/12/31
  upcoming?: string; // 例：2027/1/1 起改切台塑家
  prio: number;
}

export interface EngineState {
  wallet: { cardId: CardId; settings: Settings }[];
  holiday: boolean;
  today: Date;
}

function setting(settings: Settings, key: string, fallback: string): string {
  const v = settings[key];
  return v === undefined ? fallback : String(v);
}

// CUBE 2027/1/1 通路異動：依商家名稱調整 tags
function effectiveTags(entry: Merchant, today: Date): Set<string> {
  const tags = new Set(entry[2].split(" ").filter(Boolean));
  const name = entry[0];
  if (today >= CUBE_2027) {
    if (name === "7-ELEVEN") tags.delete("cSelect"); // → 台塑家
    if (name === "全聯福利中心") tags.delete("cSelect"); // → 全支付
    if (name === "淘寶") tags.delete("cDigital"); // 退出玩數位
    if (name === "Booking.com") tags.delete("cTravel"); // 退出趣旅行
    if (name === "IKEA") tags.delete("cSelect"); // 退出集精選
    if (name === "Trip.com") tags.add("cTravel"); // 趣旅行保留 3%
  } else {
    if (name === "Trip.com") tags.add("cTravel");
  }
  return tags;
}

// 2027 異動預告（2026 年底顯示）
function cube2027Note(entry: Merchant, today: Date): string | undefined {
  if (today >= CUBE_2027) return undefined;
  switch (entry[0]) {
    case "7-ELEVEN": return "2027/1/1 起 CUBE 改切「台塑家」2%（集精選移除）";
    case "全聯福利中心": return "2027/1/1 起 CUBE 改切「全支付」2%，須用全支付/PX Pay 綁卡（集精選移除）";
    case "淘寶": return "2027/1/1 起淘寶退出 CUBE 玩數位";
    case "Booking.com": return "2027/1/1 起 Booking.com 退出 CUBE 趣旅行";
    case "Airbnb": return "2027/1/1 起 Airbnb 退出 CUBE 趣旅行";
    case "IKEA": return "2027/1/1 起 IKEA 退出 CUBE 集精選";
    case "Trip.com": return "2027/1/1 起 Trip.com 趣旅行 3% 不變";
    case "Agoda": return "2027/1/1 起 Agoda 趣旅行 3% 不變";
    case "Klook": return "2027/1/1 起 Klook 趣旅行 3% 不變";
    default: return undefined;
  }
}

const LIVEPLUS_SHOP = ["蝦皮購物", "酷澎 Coupang", "momo 購物網", "PChome", "寶雅"];
const HUIZUAN_NAMES = [
  "momo 購物網", "Uber Eats", "Agoda", "Booking.com", "Amazon",
  "Netflix", "Disney+", "Spotify", "Steam / PlayStation / Nintendo",
];
const DBS_AOV_NAMES = [
  "蝦皮購物", "淘寶", "Uber Eats", "foodpanda", "麥當勞", "肯德基等速食連鎖",
  "Netflix", "Disney+", "Spotify", "YouTube Premium",
  "Steam / PlayStation / Nintendo", "巴哈姆特 / Animate", "三創生活", "拓元售票 / KKTIX",
];
const OVERSEAS_NAMES = ["海外實體消費", "日本實體店家", "韓國實體店家", "日本主題樂園"];
const UNICARD_CATS = new Set(["百貨購物", "網購數位", "餐飲", "交通加油", "旅遊海外", "藥妝生活", "訂閱影音"]);
const EXP_UBEAR = D("2027-02-28");
const UNIOPEN_NAMES = ["7-ELEVEN", "康是美", "統一時代百貨 / DREAM PLAZA", "夢時代"];
const UBEAR_SUBS = ["Netflix", "ChatGPT", "Steam / PlayStation / Nintendo"];
const SINOPAC_JCB_SHOP = ["蝦皮購物", "momo 購物網", "PChome", "淘寶", "東森購物 / PayEasy / Richart Mart", "Amazon", "酷澎 Coupang"];
const GREEN_NAMES = ["屋馬燒肉", "萬家福（家樂福量販）", "樂家康（家樂福超市）", "UNIQLO", "GU", "ZARA", "NET", "神腦 / 燦坤 / 全國電子", "Tesla 充電 / Gogoro 電池資費", "電影院", "拓元售票 / KKTIX", "星巴克 / 路易莎咖啡", "捷運（北捷/桃捷/中捷/高捷）", "MYPROTEIN / VITABOX / 營養師輕食"];
const JKOPAY_CATS = new Set(["百貨購物", "旅遊海外", "交通加油", "藥妝生活"]);

export function getOptions(entry: Merchant, state: EngineState): Option[] {
  const { today, holiday } = state;
  const tags = effectiveTags(entry, today);
  const has = (t: string) => tags.has(t);
  const name = entry[0];
  const category = entry[1];
  const expired1231 = today > EXP_1231;
  const upcoming = cube2027Note(entry, today);
  const list: Option[] = [];
  const inWallet = new Map(state.wallet.map((w) => [w.cardId, w.settings]));
  const push = (o: Option) => { if (inWallet.has(o.cardId)) list.push(o); };

  // ===== Richart =====
  if (inWallet.has("richart")) {
    const level = setting(inWallet.get("richart") ?? {}, "level", "2");
    const rr = (rate: number) => (level === "1" ? Math.min(rate, 1.3) : rate);
    if (!expired1231) {
      if (has("rChill10")) push({ cardId: "richart", plan: "Chill刷", rate: rr(10), pay: "實體卡／感應／LINE Pay", payType: "card", note: "指定店家 10%，限獨立店或臺灣官網，百貨／外送平台內消費不算。", expiresSoon: "至 2026/12/31", prio: 10 });
      if (has("rChill5")) push({ cardId: "richart", plan: "Chill刷", rate: rr(5), pay: "實體卡／感應／LINE Pay", payType: "card", note: "指定店家 5%，限獨立店或臺灣官網。", expiresSoon: "至 2026/12/31", prio: 10 });
      if (has("rChill33")) push({ cardId: "richart", plan: "Chill刷", rate: rr(3.3), pay: "實體卡／感應／LINE Pay", payType: "card", note: "指定店家 3.3%。", expiresSoon: "至 2026/12/31", prio: 20 });
    }
    if (has("rPay38")) push({ cardId: "richart", plan: "Pay著刷", rate: rr(3.8), pay: "台新 Pay 付款", payType: "taishinpay", note: "切 Pay著刷並用台新 Pay（含 TWQR 掃碼）付款。", prio: 15 });
    const plan33: [string, string, string][] = [
      ["rDaily", "天天刷", "切天天刷，實體卡或 Apple／Google／Samsung Pay 感應（LINE Pay 不算）。"],
      ["rBig", "大筆刷", "切大筆刷，實體卡或感應支付（LINE Pay 不算）。"],
      ["rFood", "好饗刷", "切好饗刷，實體卡或感應支付（LINE Pay 不算）。"],
      ["rDigital", "數趣刷", "切數趣刷，官網直刷；App Store／Google Play 內購不算。"],
      ["rTravel", "玩旅刷", "切玩旅刷。海外消費另扣 1.5% 國外交易手續費，實質約 1.8%。"],
    ];
    for (const [tag, plan, note] of plan33) {
      if (has(tag)) push({ cardId: "richart", plan, rate: rr(3.3), pay: tag === "rDigital" ? "線上輸入卡號（官網直刷）" : "實體卡／感應", payType: "card", note, prio: 20 });
    }
    if (has("rIns")) push({ cardId: "richart", plan: "免切換", rate: 1.3, pay: "刷卡繳保費", payType: "card", note: "保費免切換 1.3% 無上限，不受等級影響。", prio: 15 });
    if (has("linepay")) push({ cardId: "richart", plan: "Pay著刷", rate: rr(2.3), pay: "LINE Pay 綁 Richart", payType: "linepay", note: "切 Pay著刷，LINE Pay 綁 Richart 付款（超商、繳稅費除外）。", prio: 40 });
    if (holiday && !has("noHoliday")) push({ cardId: "richart", plan: "假日刷", rate: rr(2), pay: "實體卡／感應／LINE Pay", payType: "card", note: "國定例假日不限通路 2%（含 LINE Pay），需設定台新帳戶自扣。", prio: 45 });
  }

  // ===== CUBE =====
  if (inWallet.has("cube")) {
    const level = setting(inWallet.get("cube") ?? {}, "level", "2");
    const tier = level === "1" ? 2 : level === "3" ? 3.3 : 3;
    if (has("cDigital")) push({ cardId: "cube", plan: "玩數位", rate: tier, pay: "實體卡／感應／線上卡號", payType: "card", note: "切玩數位；綁 LINE Pay 等第三方錢包不算指定消費。", upcoming, prio: 25 });
    if (has("cFood")) push({ cardId: "cube", plan: "樂饗購", rate: tier, pay: "實體卡／感應", payType: "card", note: "切樂饗購，實體卡或 Apple／Google／Samsung Pay 感應；綁 LINE Pay 不算。", prio: 25 });
    if (has("cTravel")) push({ cardId: "cube", plan: "趣旅行", rate: tier, pay: "實體卡／感應／線上卡號", payType: "card", note: "切趣旅行。海外實體另扣 1.5% 手續費。", upcoming, prio: 25 });
    if (has("cSelect")) push({ cardId: "cube", plan: "集精選", rate: 2, pay: "實體卡／感應", payType: "card", note: "切集精選，固定 2% 不分等級。", upcoming, prio: 30 });
    if (has("cFormosa")) push({ cardId: "cube", plan: "台塑家", rate: 2, pay: "實體卡／感應", payType: "card", note: today >= CUBE_2027 ? "切台塑家，固定 2% 不分等級（2027 上半年）。" : "切台塑家，固定 2% 不分等級。", upcoming, prio: 32 });
    if (has("cPx")) push({ cardId: "cube", plan: "全支付", rate: 2, pay: "全支付 App 綁 CUBE", payType: "pxpay", note: "切全支付方案，並用全支付 App／PX Pay 綁 CUBE 付款，固定 2%；直接刷實體卡不算。", upcoming, prio: 34 });
  }

  // ===== DAWAY =====
  if (inWallet.has("daway")) {
    if (has("linepay") && !expired1231) push({ cardId: "daway", plan: "免切換", rate: 2, pay: "LINE Pay 綁 DAWAY", payType: "linepay", note: "免切換，需符合 DAWAY GO 等級；1.5% 加碼每期上限 300 點，約刷 NT$20,000 封頂。", expiresSoon: "加碼至 2026/12/31", prio: 42 });
    if (has("dawayOverseas") && !expired1231) push({ cardId: "daway", plan: "免切換", rate: 4, pay: "海外 LINE Pay 綁 DAWAY", payType: "linepay", note: "日韓等 LINE Pay 可用地區；加碼上限同國內。", expiresSoon: "加碼至 2026/12/31", prio: 12 });
  }

  // ===== Unicard 百大 =====
  if (inWallet.has("unicard")) {
    const plan = setting(inWallet.get("unicard") ?? {}, "plan", "simple");
    const isBaida = UNICARD_CATS.has(category) || has("linepay");
    if (isBaida && !has("richartZero")) {
      const rate = plan === "up" ? 4.5 : plan === "any" ? 3.5 : 3;
      const planName = plan === "up" ? "UP選" : plan === "any" ? "任意選" : "簡單選";
      const note = plan === "up"
        ? "百大指定消費 4.5%（含一般 1%）；UP選需完成任務或 149 點訂閱（2027/1/1 起 199 點），加碼上限 5,000 點/月。以月底最終方案結算。"
        : plan === "any"
          ? "百大指定消費 3.5%（含一般 1%）；須將此通路選入任意選 8 家，加碼上限 1,000 點/月。以月底最終方案結算。"
          : "百大指定消費 3%（含一般 1%）；加碼上限 1,000 點/月。一般 1% 需帳單 e 化＋玉山帳戶自扣。";
      push({ cardId: "unicard", plan: planName, rate, pay: has("linepay") ? "實體卡／感應／LINE Pay" : "實體卡／感應／線上卡號", payType: "card", note, prio: 22 });
    }
  }

  // ===== Live+ 三大通路 =====
  if (inWallet.has("liveplus")) {
    const isDining = (category === "餐飲" || category === "手搖飲咖啡") && name !== "Uber Eats" && name !== "foodpanda";
    const isShop = category === "百貨購物" || LIVEPLUS_SHOP.includes(name);
    const isFun = name === "電影院" || name === "日本主題樂園";
    if ((isDining || isShop || isFun) && !has("richartZero")) {
      push({ cardId: "liveplus", plan: "三大通路", rate: 3.88, pay: "實體卡（建議）", payType: "card", note: "餐飲/購物/娛樂加碼 3%（合計 3.88%），加碼上限 888 點/期；以 MCC 認定，外送平台排除，綁第三方支付可能不認列，建議實體卡結帳。", prio: 23 });
    }
  }

  // ===== 匯鑽指定通路 =====
  if (inWallet.has("huizuan")) {
    const flip = setting(inWallet.get("huizuan") ?? {}, "flip", "no") === "yes";
    if (HUIZUAN_NAMES.includes(name)) {
      push({ cardId: "huizuan", plan: "指定通路", rate: flip ? 6 : 3, pay: "線上卡號／實體卡", payType: "card", note: flip ? "指定通路 3% 翻倍為 6%（集滿 5,000 點＋帳戶資產 30 萬兌換，一年最多 2 份）；3% 上限 2,000 點/期。" : "21 家指定通路 3%，上限 2,000 點/期；集滿 5,000 點＋帳戶資產 30 萬可翻倍至 6%。", prio: 24 });
    }
    if (name === "街口支付合作店家") {
      push({ cardId: "huizuan", plan: "指定通路", rate: flip ? 6 : 3, pay: "街口支付綁匯鑽", payType: "jkopay", note: "綁街口支付消費為指定通路 3%（翻倍 6%），上限 2,000 點/期。", prio: 24 });
    }
  }

  // ===== J 卡 =====
  if (inWallet.has("jcard") && !expired1231 && OVERSEAS_NAMES.includes(name)) {
    push({ cardId: "jcard", plan: "日韓泰", rate: 3, pay: "實體卡／感應", payType: "card", note: "日韓泰一般消費 3% 無上限（需電子帳單或富邦帳戶自扣）；當地實體單筆滿 NT$1,000 登錄再加碼 3%，最高 6%（加碼季上限 1,000 元、限量登錄）。另扣 1.5% 手續費。", expiresSoon: "至 2026/12/31", prio: 18 });
  }

  // ===== eco 永續 =====
  if (inWallet.has("eco") && !expired1231) {
    if (OVERSEAS_NAMES.includes(name)) {
      push({ cardId: "eco", plan: "海外實體", rate: 5, pay: "實體卡／Apple Pay／Samsung Pay", payType: "card", note: "日韓泰新美歐實體 5%（含一般 1%），加碼上限 600 點/期，約刷 NT$15,000 封頂；須外幣計價，另扣手續費。", expiresSoon: "至 2026/12/31", prio: 16 });
    }
    if (name === "Tesla 充電 / Gogoro 電池資費") {
      push({ cardId: "eco", plan: "eco 指定品牌", rate: 10, pay: "App 內綁卡", payType: "card", note: "Tesla 充電/Gogoro 電池資費最高 10%（含一般 1%），加碼上限 500 點/期；第三方支付不算。", expiresSoon: "至 2026/12/31", prio: 8 });
    }
  }

  // ===== 星展傳說對決聯名卡 =====
  if (inWallet.has("dbsAov") && !expired1231) {
    const auto = setting(inWallet.get("dbsAov") ?? {}, "autodebit", "no") === "yes";
    if (auto && DBS_AOV_NAMES.includes(name)) {
      push({ cardId: "dbsAov", plan: "生活玩家精選通路", rate: 10, pay: "實體卡／線上卡號（勿綁第三方支付）", payType: "card", note: "精選通路 10%（一般 1%＋加碼 9%），加碼上限 500 點/月，約刷 NT$5,555 封頂；須設定星展帳戶自動扣繳。現金積點 1 點=NT$1，滿 300 點可折抵帳單、效期 18 個月。", expiresSoon: "至 2026/12/31", prio: 7 });
    }
    if (auto && OVERSEAS_NAMES.includes(name)) {
      push({ cardId: "dbsAov", plan: "海外實體", rate: 5, pay: "實體卡／Apple Pay／Samsung Pay", payType: "card", note: "日韓泰新美歐當地實體 5%（含一般 1%），加碼上限 500 點/月，約刷 NT$12,500 封頂，與國內精選通路分開計算；須星展帳戶自扣，另扣 1.5% 手續費。", expiresSoon: "至 2026/12/31", prio: 16 });
    }
  }

  // ===== 賴點 / 魔BUY（LINE Pay / 行動支付）=====
  if (!expired1231 && has("linepay")) {
    push({ cardId: "laidian", plan: "免切換", rate: 2, pay: "LINE Pay 綁賴點卡", payType: "linepay", note: "LINE Pay 國內單筆滿 NT$100 加碼 1%（合計 2%），加碼上限 200 點/月；需電子帳單＋綁定 LINE Pay。", expiresSoon: "至 2026/12/31", prio: 43 });
    push({ cardId: "mobuy", plan: "行動支付加碼", rate: 4, pay: "LINE Pay／街口／Apple Pay 等綁魔BUY", payType: "linepay", note: "每月登錄且行動支付累積滿 NT$3,000，加碼 3.3%（合計 4%），加碼上限 300 點/月。", expiresSoon: "至 2026/12/31", prio: 14 });
  }

  // ===== 新增 10 張：指定通路 =====
  const overseas = OVERSEAS_NAMES.includes(name) || category === "旅遊海外";
  if (inWallet.has("jiho") && !expired1231) {
    if (name === "日本實體店家") push({ cardId: "jiho", plan: "日本消費", rate: 2.5, pay: "實體卡／Apple Pay／Google Pay", payType: "card", note: "日幣消費 2.5% 無上限；登錄後行動支付再加碼 1.5%（月上限 600 元）、11 大熱門商店加碼 3%（活動期間上限 600 元），條件疊滿最高 11%。另扣 1.5% 手續費。", expiresSoon: "加碼至 2026/12/31", prio: 17 });
    if (name === "大創 DAISO") push({ cardId: "jiho", plan: "日系名店", rate: 4, pay: "實體卡／感應", payType: "card", note: "國內指定日系名店 4%（月上限 500 元，指定 23 家以官網清單為準）。", expiresSoon: "至 2026/12/31", prio: 19 });
  }
  if (inWallet.has("momocard") && !expired1231 && name === "momo 購物網") {
    push({ cardId: "momocard", plan: "momo 通路", rate: 3, pay: "momo 通路刷卡（勿綁第三方支付）", payType: "card", note: "momo 通路 3% mo幣（1 mo幣=NT$1，效期一年），每期帳單上限 2,000 mo幣；綁 LINE Pay/街口不算 3%。", expiresSoon: "至 2026/12/31", prio: 21 });
  }
  if (inWallet.has("ubear") && today <= EXP_UBEAR && !has("richartZero")) {
    if (UBEAR_SUBS.includes(name)) push({ cardId: "ubear", plan: "指定訂閱", rate: 10, pay: "線上綁卡訂閱", payType: "card", note: "指定數位訂閱（Netflix、ChatGPT、Gemini、Steam、Nintendo、PlayStation）10%，每期上限 100 元。", expiresSoon: "至 2027/2/28", prio: 9 });
    else if (category === "網購數位" || category === "訂閱影音" || has("linepay")) push({ cardId: "ubear", plan: "網路消費", rate: 3, pay: "線上刷卡／LINE Pay／街口", payType: has("linepay") && category !== "網購數位" ? "linepay" : "card", note: "網路消費 3%（含基本 1%），加碼 2% 每期上限 150 元、需帳單 e 化；實體門市感應不算網路消費，全聯/大全聯不適用。", expiresSoon: "至 2027/2/28", prio: 26 });
  }
  if (inWallet.has("sinopacJcb")) {
    if (SINOPAC_JCB_SHOP.includes(name) || category === "百貨購物" || name === "日本實體店家") {
      push({ cardId: "sinopacJcb", plan: "特選通路", rate: overseas ? 5 : 4, pay: "實體卡／線上卡號", payType: "card", note: "特選通路（指定網購/百貨/日本日幣消費）加碼 3%，加碼每期上限 300 元；需電子/行動帳單＋永豐/京城帳戶自扣。指定清單以官網為準。", expiresSoon: "至 2027/3/31", prio: 15 });
    }
    if (name === "街口支付合作店家") push({ cardId: "sinopacJcb", plan: "特選通路", rate: 4, pay: "街口支付綁永豐 JCB", payType: "jkopay", note: "綁街口支付為特選通路，加碼 3%（合計 4%），加碼每期上限 300 元；需電子/行動帳單＋自扣。", expiresSoon: "至 2027/3/31", prio: 15 });
  }
  if (inWallet.has("pandaj") && !expired1231) {
    if (OVERSEAS_NAMES.includes(name)) push({ cardId: "pandaj", plan: "日韓泰實體", rate: 4, pay: "當地實體刷當地幣別", payType: "card", note: "日韓泰當地實體 4%（海外基本 1.5%＋加碼 2.5%），加碼每期上限 300 元；海外網購/台幣結帳只剩 1.5%。另扣 1.5% 手續費。", expiresSoon: "至 2026/12/31", prio: 13 });
    else if (has("linepay")) push({ cardId: "pandaj", plan: "指定通路", rate: 3, pay: "LINE Pay／街口綁 Panda J", payType: "linepay", note: "國內指定通路（LINE Pay、街口等）3%（基本 0.5%＋加碼 2.5%），加碼每期上限 250 元。", expiresSoon: "至 2026/12/31", prio: 27 });
  }
  if (inWallet.has("uniopen") && !expired1231) {
    if (UNIOPEN_NAMES.includes(name)) push({ cardId: "uniopen", plan: "統一集團", rate: 3, pay: "實體卡／icash Pay 綁卡", payType: "card", note: "統一集團指定通路 3% OPENPOINT（加碼 2% 月上限 500 點）；單筆滿 NT$199 綁 icash Pay 再加碼 4%、跨品牌踩點最高再加碼 4%，條件疊滿最高 11%（各有月上限）。需連結 uniopen 會員。", expiresSoon: "至 2026/12/31", prio: 20 });
    else if (OVERSEAS_NAMES.includes(name)) push({ cardId: "uniopen", plan: "國外實體", rate: 3, pay: "海外實體刷卡", payType: "card", note: "國外實體商店 3% OPENPOINT 無上限，再加碼 8%（月上限 500 點）最高 11%。另扣 1.5% 手續費。", expiresSoon: "至 2026/12/31", prio: 16 });
  }
  if (inWallet.has("jkopayCard")) {
    if (name === "繳稅 / 繳費 / 儲值加值") push({ cardId: "jkopayCard", plan: "街口繳費", rate: 2.15, pay: "街口支付 App 繳費", payType: "jkopay", note: "街口 App 繳費基本 0.15% 無上限，當月累積滿 NT$1,000 手動領券再享 2%（每月上限 20 街口券、限量名額），合計最高 2.15%。", prio: 28 });
    else if ((JKOPAY_CATS.has(category) || name === "Uber Eats" || name === "foodpanda") && !has("richartZero")) push({ cardId: "jkopayCard", plan: "精選通路", rate: 3.5, pay: "街口支付／實體卡／感應", payType: "jkopay", note: "精選通路（旅遊/交通/百貨/藥妝/外送/餐飲等 30+ 通路）3.5% 街口幣（加碼 2.5% 月上限 10,000 街口幣）；街口幣折抵單筆上限 30%。指定清單以官網為準。", prio: 22 });
    else if (has("richartZero")) push({ cardId: "jkopayCard", plan: "一般消費", rate: 1, pay: "街口支付綁街口聯名卡", payType: "jkopay", note: "超商/量販限綁街口支付付款享 1% 街口幣無上限，其他付款方式不回饋。", prio: 58 });
  }
  if (inWallet.has("dual") && !expired1231 && setting(inWallet.get("dual") ?? {}, "asset", "no") === "yes") {
    if (overseas || category === "網購數位") push({ cardId: "dual", plan: "精選通路", rate: overseas ? 6 : 5, pay: "實體卡／線上卡號", payType: "card", note: "精選通路（國外實體/指定網購/旅遊）加碼 4%，每期上限 800 元；需自扣＋電子/行動帳單，且前月往來資產月均 10 萬以上或大戶/大戶Plus。", expiresSoon: "至 2026/12/31", prio: 11 });
  }
  if (inWallet.has("green") && !expired1231 && GREEN_NAMES.includes(name)) {
    push({ cardId: "green", plan: "綠色通路", rate: 5, pay: "實體卡／感應", payType: "card", note: "精選國內綠色通路 5%（含基本 1%），加碼 4% 每期上限 300 元；需電子/行動帳單＋永豐/京城帳戶自扣。家樂福僅賣場內消費。", expiresSoon: "至 2026/12/31", prio: 10 });
  }
  // 保費指定回饋
  if (has("rIns")) {
    push({ cardId: "hsbcSignature", plan: "保費", rate: 1.22, pay: "刷卡繳保費", payType: "card", note: "保費 1.22% 無上限，不限保險公司/險種。", prio: 30 });
    if (!expired1231) {
      push({ cardId: "sinopacJcb", plan: "保費", rate: 1, pay: "代扣繳保費", payType: "card", note: "代扣繳壽險/產險保費 1% 無上限（富邦人壽、三商美邦除外）。", expiresSoon: "至 2026/12/31", prio: 31 });
      push({ cardId: "green", plan: "保費", rate: 1, pay: "代扣繳保費", payType: "card", note: "代扣繳壽險/產險保費 1% 無上限，免登錄。", expiresSoon: "至 2026/12/31", prio: 31 });
      push({ cardId: "momocard", plan: "保費", rate: 0.5, pay: "刷卡繳保費", payType: "card", note: "保費 0.5% 現金回饋或最高 12 期 0 利率二選一。", expiresSoon: "至 2026/12/31", prio: 32 });
    }
  }

  // ===== 一般消費保底（逐卡）=====
  const excluded = has("noCtbc"); // 繳稅/繳費/儲值
  if (!excluded) {
    const general: Partial<Record<CardId, { rate: number; note: string; prio: number }>> = {};
    if (!has("richartZero") && !has("rIns")) {
      general.richart = { rate: 0.3, note: "沒切對方案時的一般消費回饋。", prio: 70 };
      general.cube = { rate: 0.3, note: "沒切對方案時的一般消費回饋（超商、全聯不算一般消費）。", prio: 71 };
    }
    general.ctbc = { rate: 1, note: "保底 1%，免切換（依店家是否收卡／LINE Pay）。", prio: 60 };
    if (!has("richartZero")) {
      general.unicard = { rate: 1, note: "一般消費 1% 無上限（需帳單 e 化＋玉山帳戶自扣，否則 0.3%）；超商、全聯不算。", prio: 61 };
      general.eco = { rate: 1, note: "國內外一般消費 1% 無上限。", prio: 62 };
      const aovAuto = setting(inWallet.get("dbsAov") ?? {}, "autodebit", "no") === "yes";
      general.dbsAov = aovAuto
        ? { rate: 1, note: "國內外一般消費 1% 無上限（已設定星展帳戶自扣）。", prio: 62 }
        : { rate: overseas ? 1 : 0.2, note: "未設定星展帳戶自扣：國內一般消費僅 0.2%、精選通路與海外加碼皆不適用；國外一般消費 1%。", prio: 75 };
      general.jcard = { rate: 1, note: "國內一般消費 1% 無上限（需電子帳單或富邦帳戶自扣，否則 0.5%）。", prio: 63 };
      general.laidian = { rate: 1, note: "國內一般消費 1% 無上限（需電子帳單＋綁定 LINE Pay）。", prio: 64 };
      const flip = inWallet.has("huizuan") && setting(inWallet.get("huizuan") ?? {}, "flip", "no") === "yes";
      general.huizuan = { rate: flip ? 2 : 1, note: flip ? "一般消費 1% 翻倍為 2% 無上限。" : "一般消費 1% 無上限。", prio: 65 };
      const auto = inWallet.has("liveplus") && setting(inWallet.get("liveplus") ?? {}, "autodebit", "no") === "yes";
      general.liveplus = { rate: auto ? 1.88 : 0.88, note: auto ? "一般通路 0.88%＋自扣任務加碼 1%（加碼上限 200 點/期）。" : "一般通路 0.88% 無上限；完成滙豐帳戶自扣任務再加碼 1%（上限 200 點/期）。", prio: 66 };
      general.mobuy = { rate: 0.7, note: "國內一般消費 0.7% 無上限。", prio: 67 };
      general.daway = { rate: 0.5, note: "一般消費 0.5% 無上限（需先綁定 LINE Pay）。", prio: 68 };
      if (!has("rIns")) {
        general.hsbcSignature = { rate: overseas ? 2.22 : 1.22, note: overseas ? "海外一般消費 2.22% 無上限（不含歐盟及英國實體通路）；另扣 1.5% 手續費。" : "國內一般消費 1.22% 無上限，免登錄免切換。", prio: 57 };
        general.jiho = { rate: 1, note: "國內一般消費 1% 無上限；日幣消費另有 2.5%。歐洲實體消費不回饋。", prio: 69 };
        general.momocard = { rate: 1, note: "店外一般/海外消費 1% 現金回饋無上限（折抵次 6 期帳單新增消費）。", prio: 69 };
        general.ubear = { rate: 1, note: "國內外一般消費 1% 無上限（需帳單 e 化＋玉山帳戶自扣，否則 0.5%）。", prio: 69 };
        general.sinopacJcb = { rate: overseas ? 2 : 1, note: overseas ? "國外一般消費 2% 無上限（非台幣交易）；另扣手續費。" : "國內一般消費 1% 無上限。已分期交易不回饋。", prio: 64 };
        general.pandaj = { rate: overseas ? 1.5 : 0.5, note: overseas ? "海外一般消費 1.5% 無上限。" : "國內一般消費 0.5% 無上限；綁 LINE Pay/街口等指定通路 3%。", prio: 70 };
        general.uniopen = { rate: overseas ? 2 : 1, note: overseas ? "國外一般消費 2% OPENPOINT 無上限。" : "國內一般消費 1% OPENPOINT 無上限（需連結 uniopen 會員）。", prio: 65 };
        general.jkopayCard = { rate: 1, note: "一般消費（含國內外）1% 街口幣無上限；街口幣折抵單筆上限 30%。", prio: 66 };
        general.dual = { rate: overseas ? 2 : 1, note: overseas ? "國外一般消費 2% 無上限（回饋存入外幣帳戶）。" : "國內一般消費 1% 無上限。", prio: 65 };
        general.green = { rate: overseas ? 2 : 1, note: overseas ? "國外一般消費 2% 無上限。" : "國內一般消費 1% 無上限。已分期交易不回饋。", prio: 65 };
      }
      // DAWHO 依等級
      if (inWallet.has("dawho")) {
        const tier = setting(inWallet.get("dawho") ?? {}, "tier", "basic");
        const overseas = OVERSEAS_NAMES.includes(name) || category === "旅遊海外";
        const rate = tier === "plus2" ? (overseas ? 6 : 5) : tier === "plus1" ? (overseas ? 4.5 : 3.5) : overseas ? 2 : 1;
        const note = tier === "basic"
          ? "國內 1%／國外 2% 無上限；升大戶等級完成任務可加碼。"
          : tier === "plus1"
            ? "大戶等級：基本＋任務加碼 2.5%（加碼上限 NT$400/期，需自扣＋電子帳單；保費不含）。"
            : "大戶Plus：基本＋任務加碼 4%（加碼上限 NT$1,000/期，需自扣＋電子帳單；保費不含）。";
        general.dawho = { rate, note, prio: 59 };
      }
    }
    for (const [cardId, g] of Object.entries(general) as [CardId, { rate: number; note: string; prio: number }][]) {
      push({ cardId, plan: "一般消費", rate: g.rate, pay: "實體卡／感應", payType: "card", note: g.note, prio: g.prio });
    }
  }

  // dedupe 同卡同方案同支付取最高
  const seen = new Map<string, Option>();
  for (const o of list) {
    const k = `${o.cardId}|${o.plan}|${o.payType}`;
    const prev = seen.get(k);
    if (!prev || o.rate > prev.rate) seen.set(k, o);
  }
  const out = [...seen.values()];
  out.sort((a, b) => b.rate - a.rate || a.prio - b.prio);
  return out;
}

// ---------- 搜尋 ----------
function norm(s: string): string {
  return s.toLowerCase().replace(/[\s\-_/・（）()]/g, "");
}
export function scoreMerchant(entry: Merchant, q: string): number {
  const nq = norm(q);
  if (!nq) return 0;
  const name = norm(entry[0]);
  const alias = norm(entry[3] ?? "");
  const cat = norm(entry[1]);
  if (name === nq) return 100;
  if ((entry[3] ?? "").split(" ").includes(q.toLowerCase())) return 95;
  if (name.startsWith(nq)) return 85;
  if (alias.startsWith(nq)) return 80;
  if (name.includes(nq)) return 65;
  if (alias.includes(nq)) return 60;
  if (cat.includes(nq)) return 45;
  return 0;
}

export function fmtRate(r: number): string {
  return (Math.round(r * 100) / 100).toString().replace(/\.0+$/, "");
}
