// 卡包保存（免登入版）：存在瀏覽器 localStorage，換裝置不會同步。
// 要做帳號同步：登入後改呼叫後端 API（範例見 README「加帳號同步」），
// 把 loadWallet/saveWallet 換成 fetch('/api/wallet') 即可，UI 不用改。
import { CARDS, type CardId, type Settings } from "./data";

export interface WalletEntry {
  cardId: CardId;
  settings: Settings;
}

const STORAGE_KEY = "card-reward-search:wallet:v1";

// 第一次開啟預設帶入四張卡；之後完全以使用者勾選為準，清空也不會再塞回來。
const DEFAULT_WALLET: CardId[] = ["richart", "cube", "daway", "ctbc"];
const KNOWN = new Set(CARDS.map((c) => c.id));

export function loadWallet(): WalletEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return DEFAULT_WALLET.map((cardId) => ({ cardId, settings: {} }));
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (e): e is WalletEntry =>
          !!e && typeof e === "object" &&
          KNOWN.has((e as WalletEntry).cardId) &&
          typeof (e as WalletEntry).settings === "object",
      )
      .slice(0, CARDS.length);
  } catch {
    return DEFAULT_WALLET.map((cardId) => ({ cardId, settings: {} }));
  }
}

export function saveWallet(wallet: WalletEntry[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wallet));
  } catch {
    // 無痕模式等無法寫入時忽略，卡包僅本次有效
  }
}
