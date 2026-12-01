import { useTranslation } from 'react-i18next';
import styles from './styles.module.css';

export function SkipLink() {
  const { t } = useTranslation();

  return (
    <a href="#main-content" className={styles.link}>
      {t('a11y.skip')}
    </a>
  );
}
