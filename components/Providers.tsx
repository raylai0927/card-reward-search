"use client";
// Auth.js SessionProvider 包裝，讓前端元件可用 useSession 讀登入狀態。
import { SessionProvider } from "next-auth/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
