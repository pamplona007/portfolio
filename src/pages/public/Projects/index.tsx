import { useEffect, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/public/Card';
import { Badge } from '@/components/public/Badge';
import { Button } from '@/components/public/Button';
import { useProjects } from '@/hooks/useProjects';
import { useReveal } from '@/hooks/useReveal';
import { trackPageView } from '@/services/analytics';
import { getLocalized } from '@/types';
import styles from './styles.module.css';

export default function Projects() {
  const { i18n, t } = useTranslation();
  const lang = i18n.language;
  const { projects } = useProjects('active');
  const [filter, setFilter] = useState<string | null>(null);
  const header = useReveal<HTMLElement>();
  const filters = useReveal<HTMLDivElement>();
  const grid = useReveal<HTMLElement>();

  useEffect(() => {
    trackPageView('/projects');
  }, []);

  const allTechs = Array.from(new Set(projects.flatMap((project) => project.techStack))).sort((a, b) => a.localeCompare(b));
  const filtered = filter ? projects.filter((project) => project.techStack.includes(filter)) : projects;
  const revealClass = (revealed: boolean) => `reveal ${revealed ? 'is-visible' : ''}`;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header ref={header.ref} className={`${styles.header} ${revealClass(header.revealed)}`}>
          <h1 className={styles.heading}>{t('projects.title')}</h1>
          <p className={styles.subheading}>{t('projects.subtitle')}</p>
        </header>

        <div
          ref={filters.ref}
          className={`${styles.filters} ${revealClass(filters.revealed)}`}
          role="group"
          aria-label={t('projects.filterLabel')}
        >
          <Button variant={filter === null ? 'primary' : 'ghost'} size="sm" aria-pressed={filter === null} onClick={() => setFilter(null)}>
            {t('projects.all')}
          </Button>
          {allTechs.map((tech) => (
            <Button
              key={tech}
              variant={filter === tech ? 'primary' : 'ghost'}
              size="sm"
              aria-pressed={filter === tech}
              onClick={() => setFilter(tech)}
            >
              {tech}
            </Button>
          ))}
        </div>

        <p className={styles.count} aria-live="polite">
          {t('projects.count', { count: filtered.length })}
        </p>

        <section
          ref={grid.ref}
          aria-labelledby="projects-list-title"
          className={`${styles.gridSection} ${revealClass(grid.revealed)}`}
        >
          <h2 id="projects-list-title" className="sr-only">{t('projects.listLabel')}</h2>

          {filtered.length > 0 ? (
            <div id="projects-grid" className={styles.grid}>
              {filtered.map((project) => {
                const title = getLocalized(project.title, lang);

                return (
                  <Card key={project.slug} className={styles.projectCard}>
                    <article className={styles.cardInner}>
                      <div className={styles.cardTop}>
                        <h3 className={styles.projectTitle}>{title}</h3>
                        <div className={styles.links}>
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${t('projects.repo')} — ${title}`}
                              className={styles.linkIcon}
                            >
                              <Github size={17} aria-hidden="true" />
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${t('projects.live')} — ${title}`}
                              className={styles.linkIcon}
                            >
                              <ExternalLink size={17} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className={styles.description}>{getLocalized(project.description, lang)}</p>
                      <div className={styles.techStack}>
                        {project.techStack.map((tech) => <Badge key={tech}>{tech}</Badge>)}
                      </div>
                    </article>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className={styles.empty}>
              <p role="status">{t('projects.noResults')}</p>
              <Button variant="ghost" size="sm" onClick={() => setFilter(null)}>
                {t('projects.clearFilter')}
              </Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
