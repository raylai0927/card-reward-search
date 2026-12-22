// Auth.js v5（next-auth beta）設定：Google 登入。
// 需要環境變數 GOOGLE_CLIENT_ID、GOOGLE_CLIENT_SECRET、AUTH_SECRET（見 .env.example / README）。
// 未設定時不掛 Google provider，網站照常運作（卡包存在 localStorage），登入按鈕顯示「未設定」。
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const googleAuthConfigured = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
);

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  // 未設定 Google 登入時用一次性隨機 secret，讓 /api/auth/session 正常回 null 而非 500；
  // 已設定 Google 卻缺 AUTH_SECRET 時不給 fallback，保留設定錯誤訊號。
  secret:
    process.env.AUTH_SECRET ??
    (googleAuthConfigured ? undefined : crypto.randomUUID()),
  providers: googleAuthConfigured
    ? [
        Google({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
      ]
    : [],
});
