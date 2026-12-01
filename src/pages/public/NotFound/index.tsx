import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { IconArrowLeft } from '@tabler/icons-react';
import styles from './styles.module.scss';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className={styles.page}>
      <div className="container">
        <p className={styles.label}>404</p>
        <h1 className={styles.title}>{t('notFound.title')}</h1>
        <p className={styles.text}>{t('notFound.text')}</p>
        <Link to="/" className={styles.link}>
          <IconArrowLeft size={16} stroke={1.75} aria-hidden="true" />
          {t('notFound.home')}
        </Link>
      </div>
    </div>
  );
}
