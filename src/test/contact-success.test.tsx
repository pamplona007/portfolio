import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import Contact from '@/pages/public/Contact';

const mocks = vi.hoisted(() => ({
  submitContact: vi.fn(),
}));

vi.mock('@/hooks/useContact', () => ({
  useContact: () => ({
    submitContact: mocks.submitContact,
    loading: false,
  }),
}));

beforeEach(async () => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(() => ({
      matches: false,
      media: '',
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
  mocks.submitContact.mockReset();
  mocks.submitContact.mockResolvedValue(undefined);
  await i18n.changeLanguage('en');
});

describe('Contact success flow', () => {
  it('focuses the success heading and returns focus to the name field', async () => {
    const user = userEvent.setup();

    render(
      <I18nextProvider i18n={i18n}>
        <Contact />
      </I18nextProvider>,
    );

    await user.type(screen.getByLabelText('Name'), 'Ana');
    await user.type(screen.getByLabelText('Email'), 'ana@example.com');
    await user.type(screen.getByLabelText('Message'), 'A message long enough to send.');
    await user.click(screen.getByRole('button', { name: 'Send Message' }));

    const heading = await screen.findByRole('heading', { name: 'Your message is ready' });
    await waitFor(() => {
      expect(document.activeElement).toBe(heading);
    });
    expect(mocks.submitContact).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Send another message' }));

    await waitFor(() => {
      expect(document.activeElement).toBe(screen.getByLabelText('Name'));
    });
  });
});
