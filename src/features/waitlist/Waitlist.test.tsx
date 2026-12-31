import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Waitlist } from './index';

describe('waitlist preview', () => {
  it('validates email locally and makes no signup claim with the prototype adapter', async () => {
    const user = userEvent.setup();
    render(<Waitlist />);
    const input = screen.getByRole('textbox', { name: 'Email address' });
    await user.type(input, 'not-an-email');
    fireEvent.submit(input.closest('form')!);
    expect(input).toBeInvalid();
    await user.clear(input);
    await user.type(input, 'visitor@example.test');
    await user.click(screen.getByRole('button', { name: 'Join the waitlist' }));
    expect(await screen.findByRole('status')).toHaveTextContent('Prototype only. No email was saved or sent');
    expect(input).toHaveValue('');
    expect(localStorage.getItem('hungry-bites-waitlist')).toBeNull();
  });

  it('uses the injected adapter and reports adapter failure without claiming registration', async () => {
    const submit = vi.fn().mockRejectedValue(new Error('offline'));
    render(<Waitlist adapter={{ submit }} />);
    await userEvent.setup().type(screen.getByRole('textbox', { name: 'Email address' }), 'visitor@example.test');
    await userEvent.setup().click(screen.getByRole('button', { name: 'Join the waitlist' }));
    await waitFor(() => expect(submit).toHaveBeenCalledWith('visitor@example.test'));
    expect(await screen.findByRole('status')).toHaveTextContent('No signup was recorded');
  });
});
