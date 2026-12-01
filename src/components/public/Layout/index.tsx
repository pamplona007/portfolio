import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Header } from '../Header';
import { Footer } from '../Footer';
import styles from './styles.module.scss';

export function PublicLayout() {
  const { t } = useTranslation();

  return (
    <div className={`page-surface ${styles.wrapper}`}>
      <a className={styles.skip} href="#main">
        {t('a11y.skipToContent')}
      </a>
      <Header />
      <main id="main" className={styles.main} tabIndex={-1}>
        <Suspense fallback={<p className={styles.fallback}>{t('a11y.loading')}</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
