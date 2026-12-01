import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import { AppLoader } from '@/components/public/AppLoader';
import { Button } from '@/components/public/Button';
import { Header } from '@/components/public/Header';
import { PublicLayout } from '@/components/public/Layout';
import { LanguageToggle } from '@/components/public/LanguageToggle';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useReveal } from '@/hooks/useReveal';
import Contact from '@/pages/public/Contact';
import Projects from '@/pages/public/Projects';
import { getLocalized, normalizeLanguage } from '@/types';

function mediaQuery(matches: boolean) {
  return {
    matches,
    media: '',
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };
}

function renderWithI18n(ui: React.ReactNode) {
  return render(<I18nextProvider i18n={i18n}>{ui}</I18nextProvider>);
}

function MetaProbe() {
  useDocumentMeta();
  return <h1>Probe</h1>;
}

function RevealProbe() {
  const { ref, revealed } = useReveal<HTMLDivElement>();
  return <div ref={ref}>{revealed ? 'revealed' : 'hidden'}</div>;
}

beforeEach(async () => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(() => mediaQuery(false)),
  });

  Object.defineProperty(window, 'scrollTo', { writable: true, value: vi.fn() });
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

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0].tagName).toBe('A');
    expect(links[0].querySelector('button')).toBeNull();
    expect(links[0].closest('button')).toBeNull();
  });
});

describe('Header', () => {
  it('opens the mobile menu as a modal, moves focus, locks scroll and closes on Escape', async () => {
    const user = userEvent.setup();
    renderWithI18n(
      <MemoryRouter>
        <Header />
        <main id="main-content" tabIndex={-1} />
        <footer />
      </MemoryRouter>,
    );

    const menuButton = screen.getByRole('button', { name: 'Open menu' });
    expect(menuButton.getAttribute('aria-controls')).toBeNull();

    await user.click(menuButton);

    const dialog = screen.getByRole('dialog', { name: 'Navigation menu' });
    const panel = document.getElementById('mobile-navigation');

    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');
    expect(menuButton.getAttribute('aria-controls')).toBe('mobile-navigation');
    expect(panel).not.toBeNull();
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.activeElement).toBe(within(panel as HTMLElement).getByRole('link', { name: 'Home' }));
    expect(document.getElementById('main-content')?.hasAttribute('inert')).toBe(true);
    expect(document.querySelector('footer')?.hasAttribute('inert')).toBe(true);

    await user.keyboard('{Escape}');

    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    expect(menuButton.getAttribute('aria-controls')).toBeNull();
    expect(document.getElementById('mobile-navigation')).toBeNull();
    expect(document.body.style.overflow).toBe('');
    expect(document.activeElement).toBe(menuButton);
    expect(document.getElementById('main-content')?.hasAttribute('inert')).toBe(false);
    expect(document.querySelector('footer')?.hasAttribute('inert')).toBe(false);
  });

  it('wraps Tab and Shift+Tab inside the open menu', async () => {
    const user = userEvent.setup();
    const rects = vi.spyOn(Element.prototype, 'getClientRects').mockReturnValue(
      [{ width: 1, height: 1 }] as unknown as DOMRectList,
    );

    renderWithI18n(
      <MemoryRouter>
        <Header />
        <main id="main-content" tabIndex={-1} />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: 'Open menu' }));

    const dialog = screen.getByRole('dialog', { name: 'Navigation menu' });
    const panel = document.getElementById('mobile-navigation') as HTMLElement;
    const first = dialog.querySelector('a') as HTMLElement;
    const links = within(panel).getAllByRole('link');
    const last = links[links.length - 1];

    last.focus();
    await user.keyboard('{Tab}');
    expect(document.activeElement).toBe(first);

    first.focus();
    await user.keyboard('{Shift>}{Tab}{/Shift}');
    expect(document.activeElement).toBe(last);

    rects.mockRestore();
  });

  it('closes on a same-route link and returns focus to the page', async () => {
    const user = userEvent.setup();
    renderWithI18n(
      <MemoryRouter initialEntries={['/']}>
        <Header />
        <main id="main-content" tabIndex={-1} />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const panel = document.getElementById('mobile-navigation') as HTMLElement;
    await user.click(within(panel).getByRole('link', { name: 'Home' }));

    await waitFor(() => {
      expect(document.activeElement).toBe(document.getElementById('main-content'));
    });
    expect(document.getElementById('mobile-navigation')).toBeNull();
    expect(document.body.style.overflow).toBe('');
  });
});

describe('LanguageToggle', () => {
  it('keeps the visible code in the accessible name and updates the language', async () => {
    const user = userEvent.setup();
    renderWithI18n(<LanguageToggle />);

    const portuguese = screen.getByRole('button', { name: 'Português (PT)' });
    expect(portuguese.textContent).toBe('PT');

    await user.click(portuguese);

    await waitFor(() => {
      expect(i18n.language).toBe('pt');
    });
    expect(portuguese.getAttribute('aria-pressed')).toBe('true');
    expect(localStorage.getItem('portfolio-language')).toBe('pt');
  });
});

describe('Contact form', () => {
  it('links every validation error to its field and announces it', async () => {
    const user = userEvent.setup();
    renderWithI18n(<Contact />);

    await user.click(screen.getByRole('button', { name: 'Send Message' }));

    const nameInput = screen.getByLabelText('Name');
    const emailInput = screen.getByLabelText('Email');
    const messageInput = screen.getByLabelText('Message');
    const nameError = await screen.findByText('Name must be at least 2 characters');
    const emailError = screen.getByText('Please enter a valid email');
    const messageError = screen.getByText('Message must be at least 10 characters');

    expect(nameInput.getAttribute('aria-invalid')).toBe('true');
    expect(nameInput.getAttribute('aria-describedby')).toBe('name-error');
    expect(nameError.id).toBe('name-error');
    expect(nameError.getAttribute('role')).toBe('alert');

    expect(emailInput.getAttribute('aria-invalid')).toBe('true');
    expect(emailInput.getAttribute('aria-describedby')).toBe('email-error');
    expect(emailError.id).toBe('email-error');
    expect(emailError.getAttribute('role')).toBe('alert');

    expect(messageInput.getAttribute('aria-invalid')).toBe('true');
    expect(messageInput.getAttribute('aria-describedby')).toBe('message-error');
    expect(messageError.id).toBe('message-error');
    expect(messageError.getAttribute('role')).toBe('alert');
  });
});

describe('Page shell', () => {
  it('renders a skip link and moves focus to main on route load', async () => {
    renderWithI18n(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<p>Home page</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    const skipLink = screen.getByRole('link', { name: 'Skip to content' });
    expect(skipLink.getAttribute('href')).toBe('#main-content');

    await waitFor(() => {
      expect(document.activeElement).toBe(document.getElementById('main-content'));
    });
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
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

    await i18n.changeLanguage('pt-BR');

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

    const count = screen.getByText('2 projects');
    expect(count.getAttribute('aria-live')).toBe('polite');
  });
});

describe('Reduced motion', () => {
  it('reveals content without waiting for an intersection', async () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation(() => mediaQuery(true)),
    });

    render(<RevealProbe />);

    await waitFor(() => {
      expect(screen.getByText('revealed')).toBeTruthy();
    });
  });
});

describe('Localized content', () => {
  it('normalizes a regional Portuguese code before looking up content', () => {
    expect(normalizeLanguage('pt-BR')).toBe('pt');
    expect(normalizeLanguage('en-GB')).toBe('en');
    expect(getLocalized({ en: 'Work', pt: 'Trabalho' }, 'pt-BR')).toBe('Trabalho');
  });
});
