import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { LaunchOffer } from './index';
import { CustomerReviews } from '../reviews';

const approved = { enabled: true, status: 'approved', evidence: 'Owner fixture sign-off' } as const;

it('withholds disabled, draft and expired offers until eligible', () => {
  const title = 'Display-only fixture';
  const base = { title, terms: 'Fixture terms' };
  const today = '2026-12-31';
  const { rerender } = render(<LaunchOffer today={today} offer={{ ...base, approval: { ...approved, enabled: false } }} />);
  expect(screen.queryByText(title)).toBeNull();
  rerender(<LaunchOffer today={today} offer={{ ...base, approval: { ...approved, status: 'draft' } }} />);
  expect(screen.queryByText(title)).toBeNull();
  rerender(<LaunchOffer today={today} offer={{ ...base, approval: { ...approved, endsOn: '2026-12-30' } }} />);
  expect(screen.queryByText(title)).toBeNull();
  rerender(<LaunchOffer today={today} offer={{ ...base, approval: approved }} />);
  expect(screen.getByText(title)).toBeVisible();
});

it('requires approval evidence and a valid source for published review content', () => {
  const base = { id: 'fixture', quote: 'Approved test fixture quote', reviewer: 'Fixture reviewer' };
  const { rerender } = render(<CustomerReviews reviews={[{ ...base, approval: approved, source: 'javascript:alert(0)' }]} />);
  expect(screen.queryByText(base.quote)).toBeNull();
  rerender(<CustomerReviews reviews={[{ ...base, approval: { ...approved, evidence: '' }, source: 'https://example.test/review' }]} />);
  expect(screen.queryByText(base.quote)).toBeNull();
  rerender(<CustomerReviews reviews={[{ ...base, approval: approved, source: 'https://example.test/review' }]} />);
  expect(screen.getByText(base.quote)).toBeVisible();
});
