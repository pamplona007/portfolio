import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { IconArrowDown, IconArrowRight, IconArrowUpRight, IconMail } from '@tabler/icons-react';
import { ProjectList } from '@/components/public/ProjectList';
import { Reveal } from '@/components/public/Reveal';
import { SkillGroups } from '@/components/public/SkillGroups';
import { TechField } from '@/components/public/TechField';
import { useProfile } from '@/hooks/useProfile';
import { useProjects } from '@/hooks/useProjects';
import { useAboutData } from '@/hooks/useAboutData';
import { getLocalized } from '@/types';
import styles from './styles.module.scss';

const defaultProfile = {
  name: 'Lucas Pamplona',
  title: 'Senior Full-Stack Developer',
  tagline: 'Building scalable systems with clean architecture',
  email: 'pamplona.developer@gmail.com',
};

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { profile } = useProfile();
  const { projects } = useProjects();
  const { skills } = useAboutData();
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const name = getLocalized(profile?.name, lang) || defaultProfile.name;
  const title = getLocalized(profile?.title, lang) || defaultProfile.title;
  const tagline = getLocalized(profile?.tagline, lang) || defaultProfile.tagline;
  const email = profile?.socialEmail ?? defaultProfile.email;

  const activeProject = projects.find((project) => project.slug === activeSlug);
  const activeStack = activeProject?.techStack ?? [];

  const stats = [
    { number: profile?.yearsExperience ?? 0, label: t('home.yearsExp') },
    { number: profile?.projectsDelivered ?? 0, label: t('home.projectsDelivered') },
    { number: profile?.yearsAtCompany ?? 0, label: t('home.yearsAtElse') },
  ];

  return (
    <div>
      <section className={styles.hero} aria-labelledby="hero-name">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroHead}>
            <p className={styles.eyebrow}>{title}</p>
            <h1 id="hero-name" className={styles.name}>
              {name}
            </h1>
          </div>

          <div className={styles.stage}>
            <TechField skills={skills} activeStack={activeStack} lang={lang} />

            {activeProject ? (
              <div className={styles.selection}>
                <p className={styles.selectionLabel}>{t('home.selected')}</p>
                <h2 id="hero-selection-title" className={styles.selectionTitle}>
                  {getLocalized(activeProject.title, lang)}
                </h2>
                <p className={styles.selectionText}>
                  {getLocalized(activeProject.description, lang)}
                </p>
                <p className={styles.selectionMeta}>
                  <span>{getLocalized(activeProject.role, lang)}</span>
                  <span>{getLocalized(activeProject.year, lang)}</span>
                </p>
              </div>
            ) : (
              <div className={styles.selection}>
                <p className={styles.selectionLabel}>{t('home.selected')}</p>
                <h2 id="hero-selection-title" className={styles.selectionTitle}>{t('home.selectPrompt')}</h2>
                <p className={styles.selectionText}>{t('home.selectHint')}</p>
              </div>
            )}
          </div>

          <div className={styles.heroFoot}>
            <div className={styles.heroFootMain}>
              <p className={styles.tagline}>{tagline}</p>
              <div className={styles.switcher} role="group" aria-label={t('home.switcherLabel')}>
                {projects.map((project) => (
                  <button
                    key={project.slug}
                    type="button"
                    className={styles.switcherButton}
                    onClick={() => setActiveSlug(project.slug)}
                    onMouseEnter={() => setActiveSlug(project.slug)}
                    onFocus={() => setActiveSlug(project.slug)}
                    aria-pressed={project.slug === activeProject?.slug}
                  >
                    {getLocalized(project.title, lang)}
                  </button>
                ))}
              </div>
            </div>
            <a href="#work" className={styles.action}>
              {t('home.viewWork')}
              <IconArrowDown size={18} stroke={1.5} aria-hidden="true" />
            </a>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {activeProject
              ? `${getLocalized(activeProject.title, lang)} — ${activeStack.join(', ')}`
              : ''}
          </p>
        </div>
      </section>

      <section id="work" className={styles.work} aria-labelledby="work-title">
        <div className="container">
          <Reveal>
            <div className={styles.sectionHead}>
              <p className={styles.label}>{t('home.workLabel')}</p>
              <h2 id="work-title" className={styles.sectionTitle}>
                {t('home.workTitle')}
              </h2>
              <p className={styles.count}>
                {String(projects.length).padStart(2, '0')} {t('projects.count')}
              </p>
            </div>
            <ProjectList
              projects={projects}
              activeSlug={activeProject?.slug}
              onSelect={setActiveSlug}
            />
          </Reveal>
          <div className={styles.workFoot}>
            <Link to="/projects" className={styles.textLink}>
              {t('home.allProjects')}
              <IconArrowRight size={16} stroke={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.facts} aria-label={t('home.factsLabel')}>
        <div className="container">
          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt className={styles.statLabel}>{stat.label}</dt>
                <dd className={styles.statNumber}>{stat.number}+</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {skills.length > 0 && (
        <section className={styles.capabilities} aria-labelledby="capabilities-title">
          <div className="container">
            <Reveal>
              <div className={styles.sectionHead}>
                <p className={styles.label}>{t('home.capabilitiesLabel')}</p>
                <h2 id="capabilities-title" className={styles.sectionTitle}>
                  {t('home.capabilities')}
                </h2>
              </div>
              <div className={styles.skillGrid}>
                <SkillGroups skills={skills} />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className={styles.cta} aria-labelledby="cta-title">
        <div className="container">
          <Reveal>
            <div className={styles.ctaInner}>
              <div>
                <p className={styles.label}>{t('home.contactLabel')}</p>
                <h2 id="cta-title" className={styles.ctaTitle}>
                  {t('contact.title')}
                </h2>
                <p className={styles.ctaText}>{t('contact.subtitle')}</p>
              </div>
              <div className={styles.ctaActions}>
                <Link to="/contact" className={styles.action}>
                  {t('home.getInTouch')}
                  <IconArrowUpRight size={18} stroke={1.5} aria-hidden="true" />
                </Link>
                <a href={`mailto:${email}`} className={styles.ctaEmail}>
                  <IconMail size={18} stroke={1.5} aria-hidden="true" />
                  {email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
