import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { findProduct } from '../menu';
import { Bag } from './Bag';
import { cartEntries } from './cart';

it('renders the empty state and keeps quantity and removal controls actionable', async () => {
  const change = vi.fn();
  const onContinue = vi.fn();
  const user = userEvent.setup();
  const { rerender } = render(<Bag entries={[]} onChange={change} onContinue={onContinue} onCheckout={vi.fn()} />);
  await user.click(screen.getByRole('button', { name: 'Explore the menu' }));
  expect(onContinue).toHaveBeenCalledOnce();
  const line = { productId: 'chicken-momo', variant: null, quantity: 2 };
  rerender(<Bag entries={cartEntries([line], findProduct)} onChange={change} onContinue={onContinue} onCheckout={vi.fn()} />);
  expect(screen.getAllByText('€14.00')).toHaveLength(2);
  await user.click(screen.getByRole('button', { name: 'Increase Chicken Momo' }));
  await user.click(screen.getByRole('button', { name: 'Remove Chicken Momo' }));
  expect(change.mock.calls.map((call) => call[1])).toEqual([3, 0]);
});
