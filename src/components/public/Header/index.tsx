import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { IconMenu2, IconX } from '@tabler/icons-react';
import { useProfile } from '@/hooks/useProfile';
import { getLocalized } from '@/types';
import styles from './styles.module.scss';

const LOCALE_BY_LANGUAGE: Record<string, string> = {
  en: 'pt',
  pt: 'en',
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpen = useRef(false);
  const { pathname } = useLocation();
  const { i18n, t } = useTranslation();
  const { profile } = useProfile();
  const currentLanguage = i18n.language.startsWith('pt') ? 'pt' : 'en';
  const nextLanguage = LOCALE_BY_LANGUAGE[currentLanguage];
  const name = getLocalized(profile?.name, currentLanguage) || 'Lucas Pamplona';

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/about', label: t('nav.about') },
    { href: '/projects', label: t('nav.projects') },
    { href: '/contact', label: t('nav.contact') },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (wasOpen.current && !menuOpen) {
      menuButtonRef.current?.focus();
    }
    wasOpen.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.lang = currentLanguage;
    setAnnouncement(t('a11y.languageChanged'));
  }, [currentLanguage, t]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const toggleLanguage = () => {
    i18n.changeLanguage(nextLanguage);
  };

  const isActive = (href: string) => pathname === href;

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          {name}
        </Link>

        <nav className={styles.nav} aria-label={t('a11y.primaryNav')}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`${styles.navLink} ${isActive(link.href) ? styles.active : ''}`}
              aria-current={isActive(link.href) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.lang}
            onClick={toggleLanguage}
            aria-label={`${nextLanguage.toUpperCase()} — ${t('a11y.switchLanguage')}`}
            title={t('a11y.switchLanguage')}
          >
            <span lang={nextLanguage}>{nextLanguage.toUpperCase()}</span>
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
          >
            {menuOpen ? <IconX size={20} stroke={1.5} /> : <IconMenu2 size={20} stroke={1.5} />}
          </button>
        </div>
      </div>

      <div id="site-menu" className={`${styles.mobileNav} ${menuOpen ? styles.mobileOpen : ''}`}>
        <nav aria-label={t('a11y.primaryNav')}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`${styles.mobileLink} ${isActive(link.href) ? styles.mobileActive : ''}`}
              aria-current={isActive(link.href) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </header>
  );
}
