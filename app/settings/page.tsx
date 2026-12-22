"use client";

import { useEffect, useState } from "react";
import AppHeader from "@/components/AppHeader";
import { applyTheme, DEFAULT_PREFERENCES, loadPreferences, savePreferences, type AppPreferences, type ThemePreference } from "@/lib/preferences";

export default function SettingsPage() {
  const [preferences, setPreferences] = useState<AppPreferences>(DEFAULT_PREFERENCES);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = loadPreferences();
    setPreferences(saved);
    applyTheme(saved.theme);
    setReady(true);
  }, []);

  const update = (next: AppPreferences) => {
    setPreferences(next);
    savePreferences(next);
    applyTheme(next.theme);
  };

  const themes: { value: ThemePreference; label: string; detail: string }[] = [
    { value: "system", label: "跟隨裝置", detail: "依照手機或電腦的外觀設定" },
    { value: "light", label: "淺色介面", detail: "清爽明亮，適合白天使用" },
    { value: "dark", label: "深色介面", detail: "降低暗處使用時的亮度" },
  ];

  return <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
    <AppHeader section="SETTINGS" />
    <main className="settings-page">
    <section className="settings-card">
      <div className="eyebrow"><span className="eyebrow-dot" />PERSONALIZE</div>
      <h1 className="mt-3 text-3xl font-black">設定</h1>
      <p className="mt-2 text-sm leading-6 text-[var(--dim)]">調整常用試算方式與介面外觀，設定會保存在這台裝置。</p>

      <div className="setting-group">
        <label className="setting-title" htmlFor="default-amount">預設試算金額</label>
        <p className="setting-description">每次查看店家回饋時，先用這個金額估算可得回饋。</p>
        <div className="amount-control"><span>NT$</span><input id="default-amount" type="number" min={0} max={1000000} step={100} value={preferences.defaultAmount} disabled={!ready} onChange={(event) => update({ ...preferences, defaultAmount: Math.min(1000000, Math.max(0, Number(event.target.value) || 0)) })} /><span>元</span></div>
        <div className="amount-presets">{[500, 1000, 3000, 5000].map((amount) => <button type="button" key={amount} className={preferences.defaultAmount === amount ? "selected" : ""} onClick={() => update({ ...preferences, defaultAmount: amount })}>${amount.toLocaleString("zh-TW")}</button>)}</div>
      </div>

      <div className="setting-group">
        <h2 className="setting-title">介面外觀</h2>
        <p className="setting-description">選擇適合你的閱讀模式。</p>
        <div className="theme-options">{themes.map((theme) => <button type="button" key={theme.value} aria-pressed={preferences.theme === theme.value} className={`theme-option ${preferences.theme === theme.value ? "selected" : ""}`} onClick={() => update({ ...preferences, theme: theme.value })}><span className={`theme-swatch ${theme.value}`} /><span className="theme-copy"><b>{theme.label}</b><small>{theme.detail}</small></span><span className="theme-radio" /></button>)}</div>
      </div>
      <div className="setting-group">
        <h2 className="setting-title">帳號與資料同步</h2>
        <p className="setting-description">卡包、收藏與偏好目前保存在這台裝置的瀏覽器，換裝置不會自動同步。</p>
        <p className="account-note mt-3">Google 登入與跨裝置同步需要先設定 Supabase 專案、Google OAuth 憑證與資料表政策。目前尚未連接登入服務，因此不會顯示無法使用的登入按鈕。</p>
      </div>
      <p className="settings-saved">✓ 設定會自動儲存</p>
    </section>
    </main>
  </div>;
}
