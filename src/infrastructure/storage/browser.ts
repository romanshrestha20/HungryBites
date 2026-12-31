import type { CartStorage } from '../../features/cart';

export function browserStorage(key: string): CartStorage {
  return {
    read() {
      try { return JSON.parse(localStorage.getItem(key) ?? 'null') as unknown; }
      catch { return null; }
    },
    write(value) {
      try { localStorage.setItem(key, JSON.stringify(value)); }
      catch { /* The bag stays usable in memory if persistence is unavailable. */ }
    },
  };
}
