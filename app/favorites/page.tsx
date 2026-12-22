"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AppHeader from "@/components/AppHeader";
import { ALL_MERCHANTS } from "@/lib/data";
import { loadFavorites, saveFavorites } from "@/lib/favorites";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => { setFavorites(loadFavorites()); setReady(true); }, []);
  useEffect(() => { if (ready) saveFavorites(favorites); }, [favorites, ready]);

  const shops = favorites.map((name) => ALL_MERCHANTS.find((merchant) => merchant[0] === name)).filter((merchant) => merchant !== undefined);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <AppHeader section="FAVORITES" />
      <main className="page-shell">
        <section className="page-intro">
          <div className="eyebrow"><span className="eyebrow-dot" />YOUR SHORTLIST</div>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">收藏店家</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--dim)]">把常去的店家收在這裡，之後直接查看你卡包裡的最佳回饋。收藏保存在這台裝置。</p>
        </section>
        {!ready ? <p className="mt-5 text-sm text-[var(--dim)]">讀取收藏中…</p> : shops.length ? (
          <div className="favorite-grid mt-5">
            {shops.map((merchant) => merchant && (
              <div className="favorite-card" key={merchant[0]}>
                <Link href={`/result?shop=${encodeURIComponent(merchant[0])}`}>
                  {merchant[0]}<small>{merchant[1]}</small>
                </Link>
                <button type="button" className="favorite-button is-favorite" aria-label={`取消收藏${merchant[0]}`} onClick={() => setFavorites((current) => current.filter((name) => name !== merchant[0]))}>★</button>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
            <div className="text-3xl" aria-hidden="true">☆</div>
            <h2 className="mt-2 font-black">還沒有收藏店家</h2>
            <p className="mt-1 text-sm text-[var(--dim)]">在搜尋結果旁點星號，就能快速收進這裡。</p>
            <Link className="mt-4 inline-flex rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)] no-underline" href="/">開始搜尋</Link>
          </div>
        )}
      </main>
    </div>
  );
}
