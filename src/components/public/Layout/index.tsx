import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Header } from '../Header';
import { Footer } from '../Footer';
import { BackgroundEffects } from '../BackgroundEffects';
import { SkipLink } from '../SkipLink';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import styles from './styles.module.css';

function PageFallback() {
  const { t } = useTranslation();

  return (
    <div className={styles.fallback} role="status">
      <span className="sr-only">{t('a11y.loading')}</span>
      <div className={styles.fallbackLine} aria-hidden="true" />
      <div className={styles.fallbackTitle} aria-hidden="true" />
      <div className={styles.fallbackText} aria-hidden="true" />
      <div className={styles.fallbackText} aria-hidden="true" />
    </div>
  );
}

export function PublicLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  useDocumentMeta();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className={styles.wrapper}>
      <BackgroundEffects />
      <SkipLink />
      <Header />
      <main ref={mainRef} id="main-content" className={styles.main} tabIndex={-1}>
        <Suspense fallback={<PageFallback />}>
          <div key={pathname} className={styles.route}>
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
