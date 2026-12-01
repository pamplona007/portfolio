import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/public/Button';
import { Card } from '@/components/public/Card';
import { SkillChip } from '@/components/public/SkillChip';
import { TechLogo } from '@/components/public/TechLogo';
import { useProfile } from '@/hooks/useProfile';
import { useProjects } from '@/hooks/useProjects';
import { useAboutData } from '@/hooks/useAboutData';
import { useReveal } from '@/hooks/useReveal';
import { trackPageView } from '@/services/analytics';
import { getLocalized } from '@/types';
import styles from './styles.module.css';

const defaultProfile = {
  name: 'Lucas Pamplona',
  title: 'Senior Full Stack Developer',
  tagline: 'Building digital experiences that matter',
  location: 'Fortaleza, Brazil',
  github: 'https://github.com/pamplona007',
  linkedin: 'https://linkedin.com/in/lucaspamplona',
  email: 'pamplona.developer@gmail.com',
};

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { profile } = useProfile();
  const { projects } = useProjects();
  const { skills } = useAboutData();
  const statsSection = useReveal<HTMLElement>();
  const featuredSection = useReveal<HTMLElement>();
  const toolkitSection = useReveal<HTMLElement>();
  const ctaSection = useReveal<HTMLElement>();

  useEffect(() => {
    trackPageView('/');
  }, []);

  const name = getLocalized(profile?.name, lang) ?? defaultProfile.name;
  const title = getLocalized(profile?.title, lang) ?? defaultProfile.title;
  const tagline = getLocalized(profile?.tagline, lang) ?? defaultProfile.tagline;
  const location = getLocalized(profile?.location, lang) || defaultProfile.location;
  const github = profile?.socialGithub ?? defaultProfile.github;
  const linkedin = profile?.socialLinkedin ?? defaultProfile.linkedin;
  const email = profile?.socialEmail ?? defaultProfile.email;

  const nameParts = name.split(' ');
  const nameLine1 = nameParts.slice(0, Math.ceil(nameParts.length / 2)).join(' ');
  const nameLine2 = nameParts.slice(Math.ceil(nameParts.length / 2)).join(' ');

  const stats = [
    { number: `${profile?.yearsExperience ?? 0}+`, label: t('home.yearsExp') },
    { number: `${profile?.projectsDelivered ?? 0}+`, label: t('home.projectsDelivered') },
    { number: `${profile?.yearsAtCompany ?? 0}+`, label: t('home.yearsAtElse') },
  ];

  const featuredProjects = projects.slice(0, 3);
  const revealClass = (revealed: boolean) => `reveal ${revealed ? 'is-visible' : ''}`;

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.container}>
          <div className={styles.heroInner}>
            {skills.length > 0 && (
              <div className={styles.skillsCloud} aria-hidden="true">
                {skills.map((skill, index) => (
                  <div
                    key={skill.id ?? getLocalized(skill.name, lang)}
                    className={styles.cloudChip}
                    style={{ animationDelay: `${(index % 7) * 0.4}s` }}
                  >
                    <SkillChip name={getLocalized(skill.name, lang)} category={skill.category} />
                  </div>
                ))}
              </div>
            )}

            <div className={styles.heroContent}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                {location}
              </p>

              <h1 id="hero-title" className={styles.name}>
                <span>{nameLine1}</span>
                {nameLine2 && <span className={styles.nameLine2}>{nameLine2}</span>}
              </h1>

              <p className={styles.title}>{title}</p>
              <p className={styles.tagline}>{tagline}</p>

              <div className={styles.ctas}>
                <Button asChild variant="primary" size="lg">
                  <Link to="/projects">
                    {t('home.viewProjects')}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <Link to="/contact">{t('home.getInTouch')}</Link>
                </Button>
              </div>

              <div className={styles.social}>
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={`GitHub — ${t('a11y.opensInNewTab')}`}
                >
                  <Github size={20} aria-hidden="true" />
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={`LinkedIn — ${t('a11y.opensInNewTab')}`}
                >
                  <Linkedin size={20} aria-hidden="true" />
                </a>
                <a href={`mailto:${email}`} className={styles.socialLink} aria-label="Email">
                  <Mail size={20} aria-hidden="true" />
                </a>
              </div>

              <a href="#featured" className={styles.scrollIndicator} aria-label={t('home.scrollAria')}>
                <span className={styles.scrollText}>{t('home.scroll')}</span>
                <span className={styles.scrollLine} aria-hidden="true">
                  <span className={styles.scrollDot} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={statsSection.ref}
        className={`${styles.statsSection} ${revealClass(statsSection.revealed)}`}
      >
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.statItem}>
                <span className={styles.statNumber}>{stat.number}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {featuredProjects.length > 0 && (
        <section
          id="featured"
          ref={featuredSection.ref}
          className={`${styles.featuredSection} ${revealClass(featuredSection.revealed)}`}
          aria-labelledby="featured-title"
        >
          <div className={styles.container}>
            <div className={styles.featuredHeader}>
              <h2 id="featured-title" className={styles.featuredTitle}>{t('home.featuredTitle')}</h2>
              <Button asChild variant="ghost" size="sm">
                <Link to="/projects">
                  {t('home.viewAll')}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className={styles.featuredGrid}>
              {featuredProjects.map((project) => {
                const projectTitle = getLocalized(project.title, lang);
                const hasLinks = Boolean(project.repoUrl || project.liveUrl);

                return (
                  <Card key={project.slug} className={styles.featuredCard}>
                    <div className={styles.featuredCardInner}>
                      {hasLinks && (
                        <div className={styles.featuredCardTop}>
                          <div className={styles.featuredLinks}>
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${t('projects.repo')} — ${projectTitle}`}
                                className={styles.featuredLink}
                              >
                                <Github size={16} aria-hidden="true" />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${t('projects.live')} — ${projectTitle}`}
                                className={styles.featuredLink}
                              >
                                <ExternalLink size={16} aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      )}

                      <h3 className={styles.featuredCardTitle}>{projectTitle}</h3>
                      <p className={styles.featuredCardDesc}>{getLocalized(project.description, lang)}</p>

                      {project.techStack.length > 0 && (
                        <div className={styles.featuredCardTech}>
                          {project.techStack.slice(0, 3).map((tech) => (
                            <span key={tech} className={styles.techTag}>{tech}</span>
                          ))}
                        </div>
                      )}

                      <Link
                        to="/projects"
                        className={styles.featuredCardCta}
                        aria-label={`${t('home.learnMore')} — ${projectTitle}`}
                      >
                        {t('home.learnMore')}
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section
          ref={toolkitSection.ref}
          className={`${styles.marqueeSection} ${revealClass(toolkitSection.revealed)}`}
          aria-labelledby="toolkit-title"
        >
          <div className={styles.container}>
            <div className={styles.toolkitHeader}>
              <h2 id="toolkit-title" className={styles.toolkitTitle}>{t('home.toolkitTitle')}</h2>
              <p className={styles.toolkitNote}>{t('home.toolkitNote')}</p>
            </div>
          </div>

          <div className={styles.marqueeOuter} aria-hidden="true">
            <div className={styles.marqueeInner}>
              {[0, 1].map((group) => (
                <div key={group} className={styles.marqueeGroup}>
                  {skills.map((skill) => (
                    <div key={`${group}-${skill.id ?? skill.name.en}`} className={styles.marqueeItem}>
                      <TechLogo name={skill.name.en} category={skill.category} />
                      <span className={styles.marqueeName}>{getLocalized(skill.name, lang)}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <ul className="sr-only">
            {skills.map((skill) => (
              <li key={skill.id ?? skill.name.en}>{getLocalized(skill.name, lang)}</li>
            ))}
          </ul>
        </section>
      )}

      <section
        ref={ctaSection.ref}
        className={`${styles.ctaSection} ${revealClass(ctaSection.revealed)}`}
        aria-labelledby="cta-title"
      >
        <div className={styles.container}>
          <div className={styles.ctaPanel}>
            <span className={styles.ctaOrnament} aria-hidden="true">LP</span>
            <div className={styles.ctaContent}>
              <h2 id="cta-title" className={styles.ctaTitle}>{t('home.ctaTitle')}</h2>
              <p className={styles.ctaText}>{t('home.ctaText')}</p>
              <Button asChild variant="secondary" size="lg" className={styles.ctaButton}>
                <Link to="/contact">
                  {t('home.ctaButton')}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
