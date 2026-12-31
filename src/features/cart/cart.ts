import * as z from 'zod/mini';
import { createStore } from 'zustand/vanilla';
import type { Product } from '../menu';
export interface CartStorage {
  read(): unknown;
  write(value: unknown): void;
}

const storageVersion = 2;
const storedCartSchema = z.object({
  version: z.union([z.literal(1), z.literal(storageVersion)]),
  lines: z.array(z.unknown()).check(z.maxLength(250)),
});

export const maxQuantity = 99;
const lineSchema = z.object({
  productId: z.string().check(z.minLength(1)),
  variant: z.nullable(z.string().check(z.minLength(1))),
  quantity: z.int().check(z.gte(1), z.lte(maxQuantity)),
});
export type CartLine = z.infer<typeof lineSchema>;
export type CartEntry = CartLine & { product: Product; unitPrice: number };
type FindProduct = (id: string) => Product | undefined;

export function lineKey(line: Pick<CartLine, 'productId' | 'variant'>) {
  return JSON.stringify([line.productId, line.variant]);
}
function orderable(product: Product | undefined, variant: string | null): product is Product & { price: number } {
  return Boolean(product?.available && product.price !== null &&
    (product.variants.length ? variant !== null && product.variants.includes(variant) : variant === null));
}
export function cartEntries(lines: readonly CartLine[], find: FindProduct): CartEntry[] {
  return lines.flatMap((line) => {
    const product = find(line.productId);
    return orderable(product, line.variant) ? [{ ...line, product, unitPrice: product.price }] : [];
  });
}
export function subtotal(entries: readonly CartEntry[]) {
  return entries.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
}
export function restoreCart(value: unknown, find: FindProduct): CartLine[] {
  const saved = storedCartSchema.safeParse(value);
  return saved.success ? normalizeLines(saved.data.lines, find) : [];
}

function normalizeLines(candidates: readonly unknown[], find: FindProduct): CartLine[] {
  const unique = new Map<string, CartLine>();
  for (const candidate of candidates) {
    const parsed = lineSchema.safeParse(candidate);
    if (!parsed.success) continue;
    const productId = parsed.data.productId === 'fried-rice' ? 'veg-fried-rice' : parsed.data.productId;
    const line = { ...parsed.data, productId };
    if (!orderable(find(productId), line.variant)) continue;
    const key = lineKey(line);
    const previous = unique.get(key)?.quantity ?? 0;
    unique.set(key, { ...line, quantity: Math.min(maxQuantity, line.quantity + previous) });
  }
  return [...unique.values()];
}
export function createCart(find: FindProduct, storage: CartStorage) {
  return createStore<{
    lines: CartLine[];
    add(productId: string, variant?: string): boolean;
    change(key: string, quantity: number): void;
  }>((set, get) => {
    const saved = storedCartSchema.safeParse(storage.read());
    const lines = saved.success ? normalizeLines(saved.data.lines, find) : [];
    const persist = (current: CartLine[]) => storage.write({ version: storageVersion, lines: current });
    if (saved.success && saved.data.version === 1) persist(lines);

    const commit = (current: CartLine[]) => {
      set({ lines: current });
      persist(current);
    };
    return {
      lines,
      add(productId, variant) {
        const line = { productId, variant: variant ?? null, quantity: 1 };
        if (!orderable(find(productId), line.variant)) return false;
        const key = lineKey(line);
        const lines = get().lines;
        const existing = lines.find((entry) => lineKey(entry) === key);
        if (existing?.quantity === maxQuantity) return false;
        commit(existing ? lines.map((entry) => lineKey(entry) === key ? { ...entry, quantity: entry.quantity + 1 } : entry) : [...lines, line]);
        return true;
      },
      change(key, quantity) {
        if (!Number.isInteger(quantity) || quantity < 0 || quantity > maxQuantity) return;
        commit(get().lines.flatMap((line) => lineKey(line) !== key ? [line] : quantity ? [{ ...line, quantity }] : []));
      },
    };
  });
}
