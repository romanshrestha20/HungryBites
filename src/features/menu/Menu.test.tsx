import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { catalog, categories, filterProducts } from './catalog';
import { Menu } from './Menu';
import { money, webLink } from '../../shared/format';

describe('menu preview', () => {
  it('preserves all supplied prices and keeps cultural dishes outside the priced menu', () => {
    expect(catalog.filter((item) => item.available).map((item) => item.price)).toEqual([700,600,600,700,600,400,150,450,400,250,100,300,400]);
    expect(filterProducts(catalog, 'Culinary showcase').every((item) => item.price === null)).toBe(true);
    expect(money(150)).toBe('€1.50');
    expect(webLink('javascript:alert(0)')).toBeUndefined();
  });

  it('filters menu entries and shows Chatpate options without transactional controls', async () => {
    const user = userEvent.setup();
    const chatpate = catalog.find((item) => item.id === 'chatpate')!;
    render(<Menu products={catalog.filter((item) => item.price !== null)} categories={categories.filter((category) => category !== 'Culinary showcase')} selected={chatpate} onSelect={vi.fn()} />);
    const list = screen.getByRole('list', { name: 'Menu items' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(13);
    expect(screen.getByText('Options: Dry or Wet')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Street Crunch' }));
    expect(within(list).getAllByRole('listitem')).toHaveLength(4);
    expect(screen.queryByRole('button', { name: /Add to Bag/i })).not.toBeInTheDocument();
  });
});
