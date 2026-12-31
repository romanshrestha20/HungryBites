import { describe, expect, it } from 'vitest';
import { findProduct } from '../menu';
import { cartEntries, createCart, lineKey, restoreCart, subtotal } from './cart';

describe('cart domain', () => {
  it('keeps variant lines separate and totals integer minor units', () => {
    let saved: unknown;
    const storage = { read: () => saved, write: (value: unknown) => { saved = value; } };
    const cart = createCart(findProduct, storage);
    const { add, change } = cart.getState();
    expect(add('chatpate', 'Dry')).toBe(true);
    expect(add('chatpate', 'Wet')).toBe(true);
    expect(add('chatpate')).toBe(false);
    expect(add('thukpa')).toBe(false);
    expect(add('wai-wai-sadeko')).toBe(true);
    change(lineKey({ productId: 'chatpate', variant: 'Dry' }), 3);
    const reloaded = createCart(findProduct, storage);
    expect(reloaded.getState().lines.map((line) => [line.variant, line.quantity])).toEqual([['Dry', 3], ['Wet', 1], [null, 1]]);
    expect(subtotal(cartEntries(reloaded.getState().lines, findProduct))).toBe(1950);
    change(lineKey({ productId: 'chatpate', variant: 'Wet' }), 0);
    expect(cart.getState().lines).toHaveLength(2);
  });

  it('validates stored lines and caps duplicate quantities', () => {
    const good = { productId: 'chatpate', variant: 'Dry', quantity: 75 };
    expect(restoreCart({ version: 1, lines: [good, good, { ...good, variant: 'invalid' }, { ...good, quantity: -1 }, { ...good, productId: 'thukpa' }, null] }, findProduct))
      .toEqual([{ ...good, quantity: 99 }]);
    expect(restoreCart({ version: 0, lines: [good] }, findProduct)).toEqual([]);
  });
});

describe('saved bag migration', () => {
  const priorRice = { productId: 'fried-rice', variant: null, quantity: 2, price: 1 };
  const currentRice = { productId: 'veg-fried-rice', variant: null, quantity: 3 };
  const wetChatpate = { productId: 'chatpate', variant: 'Wet', quantity: 1 };
  const dryChatpate = { ...wetChatpate, variant: 'Dry' };

  it('rewrites version one to version two once, merging aliases and resolving current price', () => {
    let saved: unknown = { version: 1, lines: [priorRice, currentRice, wetChatpate, dryChatpate] };
    const writes: unknown[] = [];
    const storage = {
      read: () => saved,
      write: (value: unknown) => { saved = value; writes.push(value); },
    };
    const expected = [{ ...currentRice, quantity: 5 }, wetChatpate, dryChatpate];
    const cart = createCart(findProduct, storage);
    expect(cart.getState().lines).toEqual(expected);
    expect(cartEntries(cart.getState().lines, findProduct)[0].unitPrice).toBe(600);
    expect(subtotal(cartEntries(cart.getState().lines, findProduct))).toBe(3900);
    expect(writes).toEqual([{ version: 2, lines: expected }]);
    expect(createCart(findProduct, storage).getState().lines).toEqual(expected);
    expect(writes).toHaveLength(1);
    expect(cart.getState().add('veg-fried-rice')).toBe(true);
    expect(cart.getState().lines[0].quantity).toBe(6);
    expect(cart.getState().lines).toHaveLength(3);
  });

  it('recovers valid selections from malformed legacy lines and caps duplicate totals', () => {
    const lines = [{ ...priorRice, quantity: 98 }, currentRice, null,
      { ...priorRice, variant: 'Wet' }, { ...wetChatpate, quantity: 0 }, { ...dryChatpate, quantity: 1.5 },
      { productId: 'retired-item', variant: null, quantity: 3 }, wetChatpate];
    expect(restoreCart({ version: 1, lines }, findProduct))
      .toEqual([{ ...currentRice, quantity: 99 }, wetChatpate]);
  });

  it('leaves unsupported or malformed envelopes untouched during hydration', () => {
    for (const saved of ['invalid', null, { version: 3, lines: [currentRice] }, { version: 1, lines: {} }]) {
      const writes: unknown[] = [];
      const cart = createCart(findProduct, { read: () => saved, write: (value) => writes.push(value) });
      expect(cart.getState().lines).toEqual([]);
      expect(writes).toEqual([]);
    }
  });
});
