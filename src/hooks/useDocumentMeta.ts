import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { normalizeLanguage } from '@/types';

const pages: Record<string, string> = {
  '/': 'meta.home',
  '/about': 'meta.about',
  '/projects': 'meta.projects',
  '/contact': 'meta.contact',
};

export function useDocumentMeta() {
  const { pathname } = useLocation();
  const { i18n, t } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = normalizeLanguage(i18n.language) === 'pt' ? 'pt-BR' : 'en';
  }, [i18n.language]);

  useEffect(() => {
    const page = pages[pathname];
    const label = page ? t(page) : t('meta.home');
    document.title = `${label} · Lucas Pamplona`;
  }, [pathname, t]);
}
