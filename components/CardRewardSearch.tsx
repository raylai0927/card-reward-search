"use client";
// 前端主元件：商家搜尋、卡包勾選（localStorage 保存）、回饋排序與金額試算。
// 卡包免登入版存在瀏覽器 localStorage；要做帳號同步時改呼叫 /api/wallet（見 README）。
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { loadFavorites, saveFavorites } from "@/lib/favorites";
import { loadPreferences } from "@/lib/preferences";
import {
  ALL_MERCHANTS, CARDS, CARD_BY_ID, CATEGORIES, DATA_DATE, POPULAR,
  fmtRate, getOptions, scoreMerchant, todayTaipei,
  type CardId, type Option, type Settings,
} from "@/lib/data";
import type { Merchant } from "@/lib/merchants";
import { loadWallet, saveWallet, type WalletEntry } from "@/lib/wallet";

type PayFilter = "all" | "card" | "linepay" | "taishinpay" | "jkopay";

const PAY_FILTERS: { value: PayFilter; label: string }[] = [
  { value: "all", label: "全部支付方式" },
  { value: "card", label: "實體卡／感應" },
  { value: "linepay", label: "LINE Pay" },
  { value: "taishinpay", label: "台新 Pay" },
  { value: "jkopay", label: "街口支付" },
];

export default function CardRewardSearch({ resultOnly = false, initialMerchant }: { resultOnly?: boolean; initialMerchant?: string }) {
  const router = useRouter();
  const [wallet, setWallet] = useState<WalletEntry[]>([]);
  const [walletLoaded, setWalletLoaded] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesLoaded, setFavoritesLoaded] = useState(false);
  useEffect(() => { setWallet(loadWallet()); setWalletLoaded(true); }, []);
  useEffect(() => { if (walletLoaded) saveWallet(wallet); }, [wallet, walletLoaded]);
  useEffect(() => { setFavorites(loadFavorites()); setFavoritesLoaded(true); }, []);
  useEffect(() => { if (favoritesLoaded) saveFavorites(favorites); }, [favorites, favoritesLoaded]);

  const today = useMemo(() => todayTaipei(), []);
  const [query, setQuery] = useState("");
  const [selectedName, setSelectedName] = useState<string | null>(initialMerchant ?? null);
  const [category, setCategory] = useState<string | null>(null);
  const [payFilter, setPayFilter] = useState<PayFilter>("all");
  const [amount, setAmount] = useState(1000);
  const [holiday, setHoliday] = useState(() => {
    const d = todayTaipei().getDay();
    return d === 0 || d === 6;
  });
  useEffect(() => { setAmount(loadPreferences().defaultAmount); }, []);

  const walletIds = useMemo(() => new Set(wallet.map((w) => w.cardId)), [wallet]);

  const persist = (next: WalletEntry[]) => setWallet(next);
  const toggleCard = (cardId: CardId) => {
    if (walletIds.has(cardId)) persist(wallet.filter((w) => w.cardId !== cardId));
    else persist([...wallet, { cardId, settings: {} }]);
  };
  const setSetting = (cardId: CardId, key: string, value: string) => {
    persist(wallet.map((w) => (w.cardId === cardId ? { ...w, settings: { ...w.settings, [key]: value } } : w)));
  };

  const engineState = useMemo(() => ({ wallet, holiday, today }), [wallet, holiday, today]);

  const selected: Merchant | null = useMemo(() => {
    if (selectedName) return ALL_MERCHANTS.find((m) => m[0] === selectedName) ?? null;
    return null;
  }, [selectedName]);

  const searchResults = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return ALL_MERCHANTS
      .map((m) => ({ m, s: scoreMerchant(m, q) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 12)
      .map((x) => x.m);
  }, [query]);

  const categoryMerchants = useMemo(
    () => (category ? ALL_MERCHANTS.filter((m) => m[1] === category) : []),
    [category],
  );

  const options: Option[] = useMemo(() => {
    if (!selected) return [];
    const all = getOptions(selected, engineState);
    if (payFilter === "all") return all;
    const filtered = all.filter((o) =>
      payFilter === "card" ? o.payType === "card" || o.payType === "pxpay" : o.payType === payFilter,
    );
    return filtered.length ? filtered : all;
  }, [selected, engineState, payFilter]);

  const best = options[0];
  const bestPerCard = useMemo(() => {
    const seen = new Set<CardId>();
    return options.filter((o) => {
      if (seen.has(o.cardId)) return false;
      seen.add(o.cardId);
      return true;
    });
  }, [options]);

  const pickMerchant = (name: string) => {
    router.push(`/result?shop=${encodeURIComponent(name)}`);
  };

  const toggleFavorite = (name: string) => setFavorites((current) => current.includes(name)
    ? current.filter((item) => item !== name)
    : [...current, name]);

  const bestOfMerchant = (m: Merchant): Option | undefined => getOptions(m, engineState)[0];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <AppHeader section={resultOnly ? "REWARD RESULT" : "FIND YOUR BEST CARD"} />
      <main className="page-shell">
        {/* 搜尋 */}
        {!resultOnly && <section className="page-intro pt-2">
          <div className="eyebrow"><span className="eyebrow-dot" />SMART CARD MATCH</div>
          <h1 className="mt-3 text-[clamp(28px,7vw,42px)] font-black leading-tight">
            刷哪張<span className="bg-[linear-gradient(transparent_62%,var(--warn-line)_62%)]">回饋最高</span>？
          </h1>
          <p className="mt-2 text-[15px] text-[var(--dim)]">
            搜尋商家或通路，只從你的卡包（{wallet.length} 張）裡挑回饋最高的卡，告訴你要切哪個方案、用什麼支付。
          </p>
          <div className="mt-4 flex items-center gap-2 rounded-[20px] border-2 border-[var(--text)] bg-[var(--surface)] py-1.5 pl-5 pr-2 shadow-[0_10px_30px_rgba(16,24,40,0.10)]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="flex-none text-[var(--dim)]" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              aria-label="搜尋商家或通路"
              placeholder="例如：全聯、蝦皮、屋馬、Agoda…"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSelectedName(null); }}
              className="min-h-[48px] min-w-0 flex-1 bg-transparent text-lg font-bold outline-none placeholder:font-medium placeholder:text-[var(--dim)]"
            />
            {query && (
              <button type="button" aria-label="清除搜尋" onClick={() => setQuery("")}
                className="flex-none rounded-full px-3 text-sm font-bold text-[var(--dim)]">清除</button>
            )}
          </div>

          {/* 搜尋結果清單 */}
          {query.trim() && (
            <ul className="mt-3 overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]">
              {searchResults.map((m) => {
                const b = wallet.length ? bestOfMerchant(m) : undefined;
                return (
                  <li key={m[0]} className="relative border-b border-[var(--border)] last:border-b-0">
                    <button type="button" onClick={() => pickMerchant(m[0])}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 pr-14 text-left">
                      <span className="min-w-0">
                        <span className="block truncate font-bold">{m[0]}</span>
                        <span className="block text-xs text-[var(--dim)]">{m[1]}</span>
                      </span>
                      {b && (
                        <span className="flex-none text-right">
                          <span className="font-num text-lg font-black" style={{ color: CARD_BY_ID[b.cardId].color }}>
                            {fmtRate(b.rate)}%
                          </span>
                          <span className="block text-xs text-[var(--dim)]">{CARD_BY_ID[b.cardId].name}・{b.plan}</span>
                        </span>
                      )}
                    </button>
                    <button type="button" className={`favorite-button absolute right-2 top-1/2 -translate-y-1/2 ${favorites.includes(m[0]) ? "is-favorite" : ""}`} aria-label={`${favorites.includes(m[0]) ? "取消收藏" : "收藏"}${m[0]}`} aria-pressed={favorites.includes(m[0])} onClick={() => toggleFavorite(m[0])}>{favorites.includes(m[0]) ? "★" : "☆"}</button>
                  </li>
                );
              })}
              {searchResults.length === 0 && (
                <li className="px-4 py-4 text-sm text-[var(--dim)]">
                  查不到這個商家。可以試「一般消費（查不到的店）」或「LINE Pay 一般店家」看保底選擇。
                  <span className="mt-2 flex gap-2">
                    <button type="button" onClick={() => pickMerchant("一般消費（查不到的店）")}
                      className="rounded-full border border-[var(--border)] px-3 py-1 font-bold text-[var(--text)]">一般消費</button>
                    <button type="button" onClick={() => pickMerchant("LINE Pay 一般店家")}
                      className="rounded-full border border-[var(--border)] px-3 py-1 font-bold text-[var(--text)]">LINE Pay 店家</button>
                  </span>
                </li>
              )}
            </ul>
          )}

          {/* 常用商家 */}
          {!query.trim() && !selected && (
            <div className="mt-4 flex flex-wrap gap-2">
              {POPULAR.map((name) => (
                <button key={name} type="button" onClick={() => pickMerchant(name)}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-bold">
                  {name}
                </button>
              ))}
            </div>
          )}

          {/* 分類 */}
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="依分類瀏覽">
            {CATEGORIES.map((c) => (
              <button key={c} type="button" aria-pressed={category === c}
                onClick={() => { setCategory(category === c ? null : c); setSelectedName(null); }}
                className={`rounded-full px-3.5 py-2 text-sm font-bold ${category === c
                  ? "bg-[var(--accent)] text-[var(--on-accent)]"
                  : "bg-[var(--surface2)] text-[var(--dim)]"}`}>
                {c}
              </button>
            ))}
          </div>
          {category && (
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {categoryMerchants.map((m) => {
                const b = wallet.length ? bestOfMerchant(m) : undefined;
                return (
                  <li key={m[0]} className="relative">
                    <button type="button" onClick={() => pickMerchant(m[0])}
                      className="flex w-full items-center justify-between gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 pr-14 text-left">
                      <span className="min-w-0 truncate font-bold">{m[0]}</span>
                      {b && (
                        <span className="flex-none text-right">
                          <span className="font-num font-black" style={{ color: CARD_BY_ID[b.cardId].color }}>{fmtRate(b.rate)}%</span>
                          <span className="block text-xs text-[var(--dim)]">{CARD_BY_ID[b.cardId].name}</span>
                        </span>
                      )}
                    </button>
                    <button type="button" className={`favorite-button absolute right-2 top-1/2 -translate-y-1/2 ${favorites.includes(m[0]) ? "is-favorite" : ""}`} aria-label={`${favorites.includes(m[0]) ? "取消收藏" : "收藏"}${m[0]}`} aria-pressed={favorites.includes(m[0])} onClick={() => toggleFavorite(m[0])}>{favorites.includes(m[0]) ? "★" : "☆"}</button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>}

        {/* 結果 */}
        {selected && (
          <section className="mt-6" aria-label="搜尋結果">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-black">{selected[0]}</h2>
              <div className="flex items-center gap-2"><span className="text-sm font-bold text-[var(--dim)]">{selected[1]}</span><button type="button" className={`favorite-button ${favorites.includes(selected[0]) ? "is-favorite" : ""}`} aria-label={`${favorites.includes(selected[0]) ? "取消收藏" : "收藏"}${selected[0]}`} aria-pressed={favorites.includes(selected[0])} onClick={() => toggleFavorite(selected[0])}>{favorites.includes(selected[0]) ? "★" : "☆"}</button></div>
            </div>
            {selected[4] && <p className="mt-1 text-sm text-[var(--dim)]">{selected[4]}</p>}

            {/* 控制列 */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="支付方式篩選">
                {PAY_FILTERS.map((f) => (
                  <button key={f.value} type="button" aria-pressed={payFilter === f.value}
                    onClick={() => setPayFilter(f.value)}
                    className={`rounded-full px-3 py-1.5 text-sm font-bold ${payFilter === f.value
                      ? "bg-[var(--accent)] text-[var(--on-accent)]"
                      : "bg-[var(--surface)] text-[var(--dim)] border border-[var(--border)]"}`}>
                    {f.label}
                  </button>
                ))}
              </div>
              <button type="button" aria-pressed={holiday} onClick={() => setHoliday(!holiday)}
                className={`rounded-full px-3 py-1.5 text-sm font-bold border ${holiday
                  ? "bg-[var(--warn-bg)] text-[var(--warn-ink)] border-[var(--warn-line)]"
                  : "bg-[var(--surface)] text-[var(--dim)] border-[var(--border)]"}`}>
                {holiday ? "✓ 今天是假日（Richart 假日刷 2%）" : "今天是假日（Richart 假日刷 2%）"}
              </button>
              <label className="ml-auto flex items-center gap-2 text-sm font-bold text-[var(--dim)]">
                消費金額
                <input type="number" aria-label="消費金額（試算回饋）" min={0} step={100}
                  value={amount}
                  onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
                  className="w-24 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-right font-num font-bold text-[var(--text)]" />
                元
              </label>
            </div>

            {!walletLoaded && <p className="mt-6 text-[var(--dim)]">讀取卡包中…</p>}
            {walletLoaded && wallet.length === 0 && (
              <div className="mt-6 rounded-[var(--radius)] border border-[var(--warn-line)] bg-[var(--warn-bg)] px-4 py-4 font-bold text-[var(--warn-ink)]">
                卡包是空的。先到下方「我的卡包」勾選你持有的卡，這裡就會只從你的卡裡排序。
              </div>
            )}

            {best && wallet.length > 0 && (
              <>
                {/* 最佳卡大卡 */}
                <div className="mt-4 rounded-[24px] p-5 text-white shadow-[0_14px_36px_rgba(16,24,40,0.18)]"
                  style={{ background: `linear-gradient(135deg, ${CARD_BY_ID[best.cardId].color}, ${CARD_BY_ID[best.cardId].color}cc)` }}>
                  <p className="text-sm font-bold opacity-90">刷這張</p>
                  <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-2xl font-black">{CARD_BY_ID[best.cardId].bank} {CARD_BY_ID[best.cardId].name}</p>
                      <p className="mt-1 font-bold opacity-95">方案：{best.plan}　・　{best.pay}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-num text-5xl font-black leading-none">{fmtRate(best.rate)}<span className="text-2xl">%</span></p>
                      <p className="mt-1 text-sm font-bold opacity-95">
                        {CARD_BY_ID[best.cardId].rewardForm}・刷 NT${amount.toLocaleString("zh-TW")} 約回饋 NT${Math.round(amount * best.rate / 100).toLocaleString("zh-TW")}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed opacity-95">{best.note}</p>
                  {(best.expiresSoon || best.upcoming) && (
                    <p className="mt-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
                      {best.expiresSoon ?? best.upcoming}
                    </p>
                  )}
                </div>

                {/* 卡包排名 */}
                <h3 className="mt-6 text-lg font-black">你的卡包在這裡的排名</h3>
                <ol className="mt-3 space-y-2">
                  {bestPerCard.map((o, i) => {
                    const card = CARD_BY_ID[o.cardId];
                    return (
                      <li key={o.cardId}
                        className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                        <span className="font-num mt-0.5 w-6 flex-none text-center text-lg font-black text-[var(--dim)]">{i + 1}</span>
                        <span className="mt-1 h-3.5 w-3.5 flex-none rounded-full" style={{ background: card.color }} aria-hidden="true" />
                        <span className="min-w-0 flex-1">
                          <span className="font-black">{card.bank} {card.name}</span>
                          <span className="ml-2 rounded-full px-2 py-0.5 text-xs font-bold" style={{ background: card.colorBg, color: card.color }}>{o.plan}</span>
                          <span className="mt-0.5 block text-sm text-[var(--dim)]">{o.pay}・{card.rewardForm}</span>
                          <span className="mt-0.5 block text-sm text-[var(--dim)]">{o.note}</span>
                          {(o.expiresSoon || o.upcoming) && (
                            <span className="mt-1 inline-block rounded-full bg-[var(--warn-bg)] px-2 py-0.5 text-xs font-bold text-[var(--warn-ink)]">
                              {o.expiresSoon ?? o.upcoming}
                            </span>
                          )}
                        </span>
                        <span className="flex-none text-right">
                          <span className="font-num text-2xl font-black" style={{ color: card.color }}>{fmtRate(o.rate)}%</span>
                          <span className="block text-xs text-[var(--dim)]">約 NT${Math.round(amount * o.rate / 100).toLocaleString("zh-TW")}</span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
                {options.length > bestPerCard.length && (
                  <details className="mt-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                    <summary className="cursor-pointer font-bold">看全部方案組合（{options.length} 種）</summary>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {options.map((o, i) => (
                        <li key={`${o.cardId}-${o.plan}-${o.payType}-${i}`} className="flex items-baseline justify-between gap-3">
                          <span className="min-w-0">
                            <b>{CARD_BY_ID[o.cardId].name}</b>・{o.plan}・{o.pay}
                          </span>
                          <span className="font-num flex-none font-black" style={{ color: CARD_BY_ID[o.cardId].color }}>{fmtRate(o.rate)}%</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </>
            )}
          </section>
        )}

        {/* 我的卡包 */}
        {!resultOnly && <section id="wallet" className="mt-12 scroll-mt-6" aria-label="我的卡包">
          <h2 className="text-2xl font-black">我的卡包（已選 {wallet.length}／{CARDS.length} 張）</h2>
          <p className="mt-1 text-sm text-[var(--dim)]">
            共收錄 {CARDS.length} 張市面主要信用卡。勾選你持有的卡，搜尋結果只從卡包裡排序。等級與方案設定會影響回饋率，設定會存起來。
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {CARDS.map((card) => {
              const entry = wallet.find((w) => w.cardId === card.id);
              const inWallet = !!entry;
              return (
                <div key={card.id}
                  className={`rounded-[var(--radius)] border-2 bg-[var(--surface)] p-4 ${inWallet ? "" : "border-[var(--border)] opacity-75"}`}
                  style={inWallet ? { borderColor: card.color } : undefined}>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input type="checkbox" checked={inWallet} onChange={() => toggleCard(card.id)}
                      aria-label={`將${card.bank}${card.name}加入卡包`}
                      className="mt-1 h-5 w-5 flex-none accent-current" style={{ color: card.color }} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="h-3.5 w-3.5 flex-none rounded-full" style={{ background: card.color }} aria-hidden="true" />
                        <span className="font-black">{card.bank} {card.name}</span>
                      </span>
                      <span className="mt-1 block text-sm text-[var(--dim)]">{card.headline}</span>
                      <span className="mt-1 block text-xs text-[var(--dim)]">
                        回饋形式：{card.rewardForm}・權益期間：{card.period}
                      </span>
                    </span>
                  </label>
                  {inWallet && card.settingDefs.map((def) => (
                    <label key={def.key} className="mt-3 flex items-center justify-between gap-3 text-sm font-bold">
                      {def.label}
                      <select aria-label={`${card.name}${def.label}`}
                        value={String(entry.settings[def.key] ?? def.defaultValue)}
                        onChange={(e) => setSetting(card.id, def.key, e.target.value)}
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface2)] px-3 py-2 font-bold">
                        {def.options.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </label>
                  ))}
                  <p className="mt-3 text-xs text-[var(--dim)]">
                    來源：<a href={card.sourceUrl} target="_blank" rel="noreferrer" className="font-bold underline">{card.sourceLabel}</a>
                    （查證 {DATA_DATE}）
                  </p>
                </div>
              );
            })}
          </div>
        </section>}

        <footer className="mt-10 space-y-2 text-sm leading-relaxed text-[var(--dim)]">
          <p>
            共收錄 {CARDS.length} 張卡。資料查證日 {DATA_DATE}，來源為各銀行官網權益頁與國泰世華 2026-12-22 權益通知信，並與 CardRank 查核資料（2026-12-14）交叉核對；每張卡下方標示來源連結與權益期間。
            回饋率為銀行公告的合計回饋（含基本回饋），實際入帳以銀行計算為準；點數回饋（小樹點、台新 Point、LINE POINTS、玉山 e point、OPENPOINT、mo幣、街口幣）以 1 點 ≈ NT$1 估算，街口幣折抵單筆上限 30%。
          </p>
          <p>
            2027/1/1 起 CUBE 通路異動已內建：7-ELEVEN 改切台塑家、全聯改切全支付（須全支付/PX Pay 綁卡）、
            淘寶/Booking.com/Airbnb/IKEA 退出指定通路，Trip.com/Agoda/Klook 趣旅行 3% 不變。
            標示「至 2026/12/31」的加碼（Chill刷、DAWAY 加碼等）到期後自動不計入排名，2027 新權益公告後需更新資料。
          </p>
          <p>海外消費多數卡另扣 1.5% 國外交易手續費，比較時請看實質回饋。切換方案的卡（Richart、CUBE、Unicard）記得在消費當天（Unicard 以月底最終方案）切對方案。</p>
        </footer>
      </main>
    </div>
  );
}
