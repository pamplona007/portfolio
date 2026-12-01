import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import { AppLoader } from '@/components/public/AppLoader';
import { Button } from '@/components/public/Button';
import { Header } from '@/components/public/Header';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import Contact from '@/pages/public/Contact';
import Projects from '@/pages/public/Projects';

function renderWithI18n(ui: React.ReactNode) {
  return render(<I18nextProvider i18n={i18n}>{ui}</I18nextProvider>);
}

function MetaProbe() {
  useDocumentMeta();
  return <h1>Probe</h1>;
}

beforeEach(async () => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  document.title = '';
  await i18n.changeLanguage('en');
});

describe('Button', () => {
  it('renders a single link when asChild is set', () => {
    renderWithI18n(
      <MemoryRouter>
        <Button asChild>
          <a href="/projects">Projects</a>
        </Button>
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', { name: 'Projects' });
    expect(link.tagName).toBe('A');
    expect(link.querySelector('button')).toBeNull();
  });
});

describe('Header', () => {
  it('opens the mobile menu, moves focus, locks scroll and closes on Escape', async () => {
    const user = userEvent.setup();
    renderWithI18n(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    const menuButton = screen.getByRole('button', { name: 'Open menu' });
    await user.click(menuButton);

    expect(menuButton.getAttribute('aria-expanded')).toBe('true');
    expect(document.getElementById('mobile-navigation')).not.toBeNull();
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.activeElement?.textContent).toBe('Home');

    await user.keyboard('{Escape}');

    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    expect(document.getElementById('mobile-navigation')).toBeNull();
    expect(document.body.style.overflow).toBe('');
    expect(document.activeElement).toBe(menuButton);
  });
});

describe('Contact form', () => {
  it('links each validation error to its field and announces it', async () => {
    const user = userEvent.setup();
    renderWithI18n(<Contact />);

    await user.click(screen.getByRole('button', { name: 'Send Message' }));

    const nameInput = screen.getByLabelText('Name');
    const nameError = await screen.findByText('Name must be at least 2 characters');

    expect(nameInput.getAttribute('aria-invalid')).toBe('true');
    expect(nameInput.getAttribute('aria-describedby')).toBe('name-error');
    expect(nameError.id).toBe('name-error');
    expect(nameError.getAttribute('role')).toBe('alert');
    expect(screen.getByLabelText('Email').getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByLabelText('Message').getAttribute('aria-invalid')).toBe('true');
  });
});

describe('Document metadata', () => {
  it('sets the page title and follows the active language', async () => {
    renderWithI18n(
      <MemoryRouter initialEntries={['/projects']}>
        <MetaProbe />
      </MemoryRouter>,
    );

    expect(document.title).toBe('Projects · Lucas Pamplona');
    expect(document.documentElement.lang).toBe('en');

    await i18n.changeLanguage('pt');

    await waitFor(() => {
      expect(document.title).toBe('Projetos · Lucas Pamplona');
    });
    expect(document.documentElement.lang).toBe('pt-BR');
  });
});

describe('Projects filter', () => {
  it('marks the active filter and announces the filtered count', async () => {
    const user = userEvent.setup();
    renderWithI18n(
      <MemoryRouter>
        <AppLoader>
          <Projects />
        </AppLoader>
      </MemoryRouter>,
    );

    expect(await screen.findByText('MecaPlanning Ecosystem')).toBeTruthy();

    const nodeFilter = screen.getByRole('button', { name: 'Node.js' });
    await user.click(nodeFilter);

    expect(nodeFilter.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'All' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.queryByText('Vonixx Manufacturing')).toBeNull();
    expect(screen.getByText('2 projects')).toBeTruthy();
  });
});
