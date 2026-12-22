"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function AppHeader({ section = "" }: { section?: string }) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (!panel.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const items = [
    { href: "/", icon: "⌕", title: "回饋搜尋", detail: "查店家、比較刷卡回饋" },
    { href: "/favorites", icon: "☆", title: "收藏店家", detail: "快速開啟常去店家" },
    { href: "/#wallet", icon: "▣", title: "我的卡包", detail: "管理持有卡片與方案" },
    { href: "/settings", icon: "⚙", title: "設定", detail: "試算金額與外觀偏好" },
  ];

  return (
    <header className="site-header">
      <Link className="brand-mark" href="/" aria-label="刷卡回饋搜尋首頁">
        <span className="brand-icon">↗</span>
        <span>刷卡回饋搜尋<small>{section || "CARD REWARD GUIDE"}</small></span>
      </Link>
      <div className="menu-wrap" ref={panel}>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((value) => !value)}>
          <span className="menu-lines" aria-hidden="true"><i /><i /><i /></span>
          <span>功能選單</span>
        </button>
        {open && (
          <nav className="menu-panel" id="site-menu" aria-label="主要功能">
            <div className="menu-label">常用功能</div>
            {items.map((item) => (
              <Link key={item.href} className="menu-link" href={item.href} onClick={() => setOpen(false)}>
                <span aria-hidden="true">{item.icon}</span>
                <span>{item.title}<small className="menu-detail">{item.detail}</small></span>
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
