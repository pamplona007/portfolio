import { useTranslation } from 'react-i18next';
import styles from './styles.module.css';

const languages = [
  { code: 'en', label: 'EN', name: 'English', htmlLang: 'en' },
  { code: 'pt', label: 'PT', name: 'Português', htmlLang: 'pt-BR' },
] as const;

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { i18n, t } = useTranslation();
  const current = i18n.language.startsWith('pt') ? 'pt' : 'en';

  const changeLanguage = (code: string, htmlLang: string) => {
    if (code === current) return;
    void i18n.changeLanguage(code);
    document.documentElement.lang = htmlLang;
  };

  return (
    <div className={`${styles.group} ${className ?? ''}`} role="group" aria-label={t('a11y.language')}>
      {languages.map((language) => (
        <button
          key={language.code}
          type="button"
          lang={language.htmlLang}
          aria-label={language.name}
          aria-pressed={current === language.code}
          className={`${styles.option} ${current === language.code ? styles.active : ''}`}
          onClick={() => changeLanguage(language.code, language.htmlLang)}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}
