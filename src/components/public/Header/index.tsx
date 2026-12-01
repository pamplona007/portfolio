import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import { LanguageToggle } from '../LanguageToggle';
import styles from './styles.module.css';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { t } = useTranslation();
  const { profile } = useProfile();

  const github = profile?.socialGithub ?? 'https://github.com/pamplona007';
  const linkedin = profile?.socialLinkedin ?? 'https://linkedin.com/in/lucaspamplona';
  const email = profile?.socialEmail ?? 'pamplona.developer@gmail.com';

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/about', label: t('nav.about') },
    { href: '/projects', label: t('nav.projects') },
    { href: '/contact', label: t('nav.contact') },
  ];

  const closeMenu = useCallback(() => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  const focusMainOnClose = useRef(false);

  const navigateFromMenu = useCallback((event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === location.pathname) {
      event.preventDefault();
      focusMainOnClose.current = true;
    }
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 641px)');
    const onChange = () => {
      if (media.matches) setMobileOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (mobileOpen || !focusMainOnClose.current) return;

    focusMainOnClose.current = false;
    const timer = window.setTimeout(() => document.getElementById('main-content')?.focus(), 50);
    return () => window.clearTimeout(timer);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const main = document.getElementById('main-content');
    const footer = document.querySelector('footer');
    const skipLink = document.querySelector<HTMLElement>('a[href="#main-content"]');
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    skipLink?.setAttribute('inert', '');

    return () => {
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      skipLink?.removeAttribute('inert');
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    mobileNavRef.current?.querySelector<HTMLElement>('a, button')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = Array.from(
        headerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen, closeMenu]);

  return (
    <>
      {mobileOpen && <div className={styles.scrim} onClick={closeMenu} aria-hidden="true" />}

      <header
        ref={headerRef}
        className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${mobileOpen ? styles.menuOpen : ''}`}
        role={mobileOpen ? 'dialog' : undefined}
        aria-modal={mobileOpen ? true : undefined}
        aria-label={mobileOpen ? t('a11y.menu') : undefined}
      >
        <div className={styles.inner}>
          <Link to="/" className={styles.logo} aria-label="LP — Lucas Pamplona">
            LP
          </Link>

          <nav className={styles.nav} aria-label={t('a11y.mainNav')}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                aria-current={location.pathname === link.href ? 'page' : undefined}
                className={styles.navLink}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <LanguageToggle />
            <div className={styles.social}>
              <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={styles.socialLink}>
                <Github size={18} aria-hidden="true" />
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.socialLink}>
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a href={`mailto:${email}`} aria-label="Email" className={styles.socialLink}>
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              onClick={() => (mobileOpen ? closeMenu() : setMobileOpen(true))}
              aria-label={mobileOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
              aria-expanded={mobileOpen}
              aria-controls={mobileOpen ? 'mobile-navigation' : undefined}
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div ref={mobileNavRef} id="mobile-navigation" className={styles.mobileNav}>
            <nav aria-label={t('a11y.mainNav')}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={location.pathname === link.href ? 'page' : undefined}
                  className={styles.mobileNavLink}
                  onClick={(event) => navigateFromMenu(event, link.href)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className={styles.mobileSocial}>
              <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={styles.socialLink}>
                <Github size={20} aria-hidden="true" />
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.socialLink}>
                <Linkedin size={20} aria-hidden="true" />
              </a>
              <a href={`mailto:${email}`} aria-label="Email" className={styles.socialLink}>
                <Mail size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
