import { useTranslation } from 'react-i18next';
import { getLocalized } from '@/types';
import type { Project } from '@/types';
import styles from './styles.module.scss';

interface ProjectListProps {
  projects: Project[];
  activeSlug?: string | null;
  onSelect?: (slug: string) => void;
  titleLevel?: 'h2' | 'h3';
}

export function ProjectList({ projects, activeSlug, onSelect, titleLevel = 'h3' }: ProjectListProps) {
  const { i18n, t } = useTranslation();
  const lang = i18n.language;
  const TitleTag = titleLevel;
  const interactive = typeof onSelect === 'function';

  return (
    <ol className={styles.rows}>
      {projects.map((project) => {
        const isActive = project.slug === activeSlug;
        const classes = [styles.row, isActive ? styles.activeRow : ''].filter(Boolean).join(' ');
        const title = getLocalized(project.title, lang);

        return (
          <li
            key={project.slug}
            className={classes}
            onMouseEnter={interactive ? () => onSelect(project.slug) : undefined}
          >
            <div className={styles.main}>
              <TitleTag className={styles.title}>
                {interactive ? (
                  <button
                    type="button"
                    className={styles.titleButton}
                    onClick={() => onSelect(project.slug)}
                    onFocus={() => onSelect(project.slug)}
                    aria-pressed={isActive}
                  >
                    {title}
                  </button>
                ) : (
                  title
                )}
              </TitleTag>
              <p className={styles.description}>{getLocalized(project.description, lang)}</p>
            </div>

            <dl className={styles.meta}>
              <div className={styles.metaItem}>
                <dt>{t('projects.role')}</dt>
                <dd>{getLocalized(project.role, lang) || t('projects.notRecorded')}</dd>
              </div>
              <div className={styles.metaItem}>
                <dt>{t('projects.year')}</dt>
                <dd>{getLocalized(project.year, lang) || t('projects.notRecorded')}</dd>
              </div>
              <div className={`${styles.metaItem} ${styles.stack}`}>
                <dt>{t('projects.stack')}</dt>
                <dd>{project.techStack.join(' / ')}</dd>
              </div>
            </dl>
          </li>
        );
      })}
    </ol>
  );
}
