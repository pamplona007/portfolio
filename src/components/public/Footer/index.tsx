import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useProfile } from '@/hooks/useProfile';
import { getLocalized } from '@/types';
import styles from './styles.module.css';

export function Footer() {
  const { i18n, t } = useTranslation();
  const lang = i18n.language;
  const { profile } = useProfile();
  const year = new Date().getFullYear();

  const name = profile ? getLocalized(profile.name, lang) : 'Lucas Pamplona';
  const github = profile?.socialGithub ?? 'https://github.com/pamplona007';
  const linkedin = profile?.socialLinkedin ?? 'https://linkedin.com/in/lucaspamplona';
  const email = profile?.socialEmail ?? 'pamplona.developer@gmail.com';

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/about', label: t('nav.about') },
    { href: '/projects', label: t('nav.projects') },
    { href: '/contact', label: t('nav.contact') },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo} aria-label="LP — Lucas Pamplona">
            LP
          </Link>
          <p className={styles.copy}>© {year} {name}</p>
        </div>

        <nav className={styles.nav} aria-label={t('footer.navLabel')}>
          {navLinks.map((link) => (
            <Link key={link.href} to={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={styles.link}>
            <Github size={18} aria-hidden="true" />
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.link}>
            <Linkedin size={18} aria-hidden="true" />
          </a>
          <a href={`mailto:${email}`} aria-label="Email" className={styles.link}>
            <Mail size={18} aria-hidden="true" />
          </a>
          <a href="#main-content" className={styles.top}>
            <span>{t('a11y.backToTop')}</span>
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
