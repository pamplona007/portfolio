import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { IconBrandGithub, IconBrandLinkedin, IconMail } from '@tabler/icons-react';
import { useProfile } from '@/hooks/useProfile';
import { getLocalized } from '@/types';
import styles from './styles.module.scss';

export function Footer() {
  const { i18n, t } = useTranslation();
  const lang = i18n.language;
  const { profile } = useProfile();
  const year = new Date().getFullYear();

  const name = profile ? getLocalized(profile.name, lang) : 'Lucas Pamplona';
  const title = profile ? getLocalized(profile.title, lang) : '';
  const github = profile?.socialGithub ?? 'https://github.com/pamplona007';
  const linkedin = profile?.socialLinkedin ?? 'https://linkedin.com/in/lucaspamplona';
  const email = profile?.socialEmail ?? 'pamplona.developer@gmail.com';

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <p className={styles.name}>{name}</p>
          <p className={styles.role}>{title}</p>
        </div>

        <nav className={styles.nav} aria-label={t('footer.navigate')}>
          <Link to="/" className={styles.navLink}>{t('nav.home')}</Link>
          <Link to="/about" className={styles.navLink}>{t('nav.about')}</Link>
          <Link to="/projects" className={styles.navLink}>{t('nav.projects')}</Link>
          <Link to="/contact" className={styles.navLink}>{t('nav.contact')}</Link>
        </nav>

        <div className={styles.channels}>
          <a href={github} target="_blank" rel="noopener noreferrer" className={styles.channel}>
            <IconBrandGithub size={18} stroke={1.5} aria-hidden="true" />
            GitHub
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className={styles.channel}>
            <IconBrandLinkedin size={18} stroke={1.5} aria-hidden="true" />
            LinkedIn
          </a>
          <a href={`mailto:${email}`} className={styles.channel}>
            <IconMail size={18} stroke={1.5} aria-hidden="true" />
            {email}
          </a>
        </div>
      </div>

      <div className={styles.base}>
        <p>© {year} {name}</p>
        <p>{t('footer.rights')}</p>
      </div>
    </footer>
  );
}
