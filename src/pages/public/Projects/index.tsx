import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/public/Button';
import { ProjectList } from '@/components/public/ProjectList';
import { Reveal } from '@/components/public/Reveal';
import { useProjects } from '@/hooks/useProjects';
import styles from './styles.module.scss';

export default function Projects() {
  const { t } = useTranslation();
  const { projects } = useProjects('active');
  const [filter, setFilter] = useState<string | null>(null);

  const techs = useMemo(
    () => Array.from(new Set(projects.flatMap((project) => project.techStack))).sort(),
    [projects]
  );

  const filtered = filter
    ? projects.filter((project) => project.techStack.includes(filter))
    : projects;

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div className="container">
          <p className={styles.headerLabel}>{t('nav.projects')}</p>
          <h1 className={styles.pageTitle}>{t('projects.title')}</h1>
          <p className={styles.subtitle}>{t('projects.subtitle')}</p>
        </div>
      </header>

      <div className="container">
        <div className={styles.filters} role="group" aria-label={t('projects.filterLabel')}>
          <button
            type="button"
            className={`${styles.filter} ${filter === null ? styles.filterActive : ''}`}
            onClick={() => setFilter(null)}
            aria-pressed={filter === null}
          >
            {t('projects.all')}
          </button>
          {techs.map((tech) => (
            <button
              key={tech}
              type="button"
              className={`${styles.filter} ${filter === tech ? styles.filterActive : ''}`}
              onClick={() => setFilter(tech)}
              aria-pressed={filter === tech}
            >
              {tech}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <Reveal>
            <ProjectList projects={filtered} titleLevel="h2" />
          </Reveal>
        ) : (
          <div className={styles.empty}>
            <p>{t('projects.noResults')}</p>
            <Button variant="quiet" onClick={() => setFilter(null)}>
              {t('projects.all')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
