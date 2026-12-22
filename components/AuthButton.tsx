"use client";
// 登入/登出按鈕。未登入功能照常（卡包 localStorage）；登入後顯示名稱/頭像。
// configured=false 表示伺服器還沒設定 GOOGLE_CLIENT_ID/SECRET，按鈕停用並提示。
import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthButton({ configured }: { configured: boolean }) {
  const { data: session, status } = useSession();

  if (!configured) {
    return (
      <button
        type="button"
        disabled
        title="尚未設定 Google 登入（見 README）"
        className="cursor-not-allowed rounded-full border border-[var(--border)] bg-[var(--surface2)] px-3.5 py-2 text-sm font-bold text-[var(--dim)]"
      >
        Google 登入（未設定）
      </button>
    );
  }

  if (status === "loading") {
    return <span className="text-sm font-bold text-[var(--dim)]">…</span>;
  }

  if (session?.user) {
    return (
      <span className="flex items-center gap-2">
        {session.user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={session.user.image}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-full"
            referrerPolicy="no-referrer"
          />
        ) : null}
        <span className="max-w-[120px] truncate text-sm font-bold">
          {session.user.name ?? session.user.email}
        </span>
        <button
          type="button"
          onClick={() => signOut()}
          className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-bold"
        >
          登出
        </button>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={() => signIn("google")}
      className="rounded-full bg-[var(--accent)] px-3.5 py-2 text-sm font-bold text-[var(--on-accent)]"
    >
      Google 登入
    </button>
  );
}
