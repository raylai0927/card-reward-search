# 刷卡回饋搜尋（Card Reward Search）

搜尋商家或通路，只從你持有的信用卡「卡包」裡挑回饋最高的卡，
告訴你要切哪個方案、用什麼支付方式。收錄 23 張台灣主要信用卡、
約 170 個商家，資料標來源與查證日期。

原本是 Muse Space，這是改成一般架構、可以自己部署到外面的版本。

## 架構

```
Next.js 15（App Router）+ TypeScript + Tailwind CSS 4
├── app/
│   ├── page.tsx              首頁（掛主元件）
│   ├── result/page.tsx       商家回饋結果（獨立頁面）
│   ├── favorites/page.tsx    收藏店家
│   ├── settings/page.tsx     試算與介面設定
│   ├── layout.tsx            全站版面與 metadata（SEO 標題/描述）
│   ├── globals.css           主題變數（淺/深色）與字體
│   └── api/
│       ├── cards/route.ts    GET /api/cards   後端供出卡片目錄
│       └── search/route.ts   GET /api/search  後端版搜尋（給 App/Bot/記帳共用）
├── components/
│   ├── AppHeader.tsx         漢堡選單與主要功能導覽
│   └── CardRewardSearch.tsx  搜尋、收藏、卡包、排名與金額試算
└── lib/
    ├── data.ts               卡片目錄＋回饋規則引擎（核心資料，更新改這裡）
    ├── merchants.ts          商家資料庫
    ├── wallet.ts             卡包保存（localStorage 免登入版）
    ├── favorites.ts          收藏店家保存（localStorage）
    └── preferences.ts        試算金額與主題偏好
```

前後端分工：

- **前端**：搜尋與排序在瀏覽器即時計算（規則引擎在 `lib/data.ts`），
  卡包勾選、收藏店家與偏好存在 `localStorage`，免登入、換裝置不同步。
- **後端（API routes）**：`/api/cards`、`/api/search` 示範把資料與搜尋
  從伺服器供出。現在資料還是程式碼裡的常數；之後搬到資料庫時，
  只改這兩支 API 的讀取方式，前端改 `fetch` 即可，UI 不用動。

首頁的店家搜尋會導向 `/result?shop=店名`；漢堡選單可以前往搜尋、收藏、卡包與設定。Google 登入尚未連接，跨裝置同步需先建立 Supabase 專案、設定 Google OAuth 與資料表安全政策，再加入登入流程。

## 本機開發

需要 Node.js 18.18 以上（建議 20+）。

```bash
npm install
npm run dev
# 開 http://localhost:3000
```

正式版在本機驗證：

```bash
npm run build
npm run start
```

試 API：

```bash
curl "http://localhost:3000/api/cards"
curl "http://localhost:3000/api/search?q=全聯&cards=richart,cube,daway,ctbc&amount=1000"
```

## 部署到 Vercel（免費方案即可）

1. **推上 GitHub**
   ```bash
   git init && git add . && git commit -m "card reward search"
   # 在 GitHub 建一個空 repo 後：
   git remote add origin https://github.com/<你的帳號>/card-reward-search.git
   git push -u origin main
   ```
2. **連 Vercel**：到 [vercel.com](https://vercel.com) 用 GitHub 登入 →
   Add New Project → 選這個 repo → Framework 會自動偵測 Next.js →
   直接按 Deploy。之後每次 `git push` 都會自動重新部署。
3. **環境變數**：目前免登入版不需要任何環境變數。
   之後接 Supabase 時，在 Vercel 專案的 Settings → Environment Variables
   加上 `.env.example` 裡那三個（本機則複製成 `.env.local` 填值）。
4. **綁自己的網域**：Vercel 專案 Settings → Domains → 輸入網域，
   照指示到你的 DNS 服務商加一筆 A 或 CNAME 紀錄，HTTPS 憑證自動簽。

不想用 Vercel 也可以：`npm run build` 後任何能跑 Node 的主機
（自己的 VPS、Railway、Render）執行 `npm run start` 即可，
或用 Docker 把專案包起來。

## 資料更新方式

回饋規則每半年大改一次，這是這個網站最核心的維護工作：

1. 改 `lib/data.ts`：卡片目錄在 `CARDS`，規則引擎在 `getOptions`，
   每條規則寫明優惠期間與生效日，過期加碼會自動退出排名。
2. 新商家加到 `lib/merchants.ts`（格式：`[名稱, 分類, tags, 別名, 備註]`）。
3. 更新 `lib/data.ts` 開頭的 `DATA_DATE`（查證日期）與各卡來源連結。
4. `git push` → Vercel 自動重新部署，約一分鐘上線。

## 之後擴充

### 加帳號同步（Supabase）

1. 到 [supabase.com](https://supabase.com) 建專案，開 Auth（Email/Google 登入）。
2. 建資料表 `wallets (user_id uuid primary key, cards jsonb, updated_at timestamptz)`，
   開 Row Level Security，只允許本人讀寫自己的列。
3. 新增 `app/api/wallet/route.ts`：GET 讀目前使用者的卡包、PUT 整包覆寫，
   用 Supabase server client 驗證登入狀態。
4. 前端 `lib/wallet.ts` 的 `loadWallet/saveWallet` 改成呼叫這支 API
   （未登入時退回 localStorage），UI 元件不用改。
5. 環境變數填入 `.env.local` 與 Vercel（見 `.env.example`）。

### 加記帳／通知整合

- **消費紀錄表**：`transactions (id, user_id, card_id, merchant, amount, reward_rate, created_at)`。
- **通知來源**：銀行消費 email 轉寄到專用信箱，用 inbound email 服務
  （如 Resend/Postmark webhook）打進 `app/api/inbound/route.ts`，
  解析出商家與金額後寫入 `transactions`。
  注意：手機 App 推播無法直接攔截，實體刷卡有些銀行不寄 email，
  數字會有缺漏，呈現時要標明。
- **刷錯卡提醒**：寫入時用 `lib/data.ts` 的 `getOptions` 算這筆的實際回饋，
  再跟卡包最佳卡比較，差太多就推播提醒「這筆刷 X 卡可以多拿 Y%」。
- **每月彙總**：依卡別統計消費與回饋，提醒繳款日與點數到期。

## 資料聲明

資料查證日見 `lib/data.ts` 的 `DATA_DATE`，來源為各銀行官網權益頁，
每張卡下方標示來源連結與權益期間。本站非銀行官方，
回饋率為公告合計回饋（含基本回饋），實際入帳以銀行計算為準；
點數以 1 點 ≈ NT$1 估算。若放申辦推薦連結，依法規揭露分潤關係。
