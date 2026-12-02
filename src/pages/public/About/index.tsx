import { useEffect } from 'react';
import { Briefcase, GraduationCap, Code } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SkillChip } from '@/components/public/SkillChip';
import { useAboutData } from '@/hooks/useAboutData';
import { useReveal } from '@/hooks/useReveal';
import { trackPageView } from '@/services/analytics';
import { getLocalized } from '@/types';
import { getYear } from '@/utils/date';
import styles from './styles.module.css';

const skillGroups = [
  { key: 'frontend', label: 'about.skillsFrontend' },
  { key: 'backend', label: 'about.skillsBackend' },
  { key: 'devops', label: 'about.skillsDevops' },
  { key: 'tools', label: 'about.skillsTools' },
] as const;

export default function About() {
  const { i18n, t } = useTranslation();
  const lang = i18n.language;
  const { profile, experiences, education, skills } = useAboutData();
  const header = useReveal<HTMLElement>();
  const skillsSection = useReveal<HTMLElement>();
  const experienceSection = useReveal<HTMLElement>();
  const educationSection = useReveal<HTMLElement>();

  useEffect(() => {
    trackPageView('/about');
  }, []);

  const bio = getLocalized(profile?.bio, lang) ?? 'Senior Full Stack Developer with 8+ years of experience building web applications and REST APIs.';
  const bioParagraphs = bio.split(/\n{2,}/).filter(Boolean);

  const formatPeriod = (startDate: string, endDate: string | null, current: boolean) => {
    const start = getYear(startDate);
    const end = current ? t('about.present') : endDate ? getYear(endDate) : '';
    return `${start} — ${end}`;
  };

  const revealClass = (revealed: boolean) => `reveal ${revealed ? 'is-visible' : ''}`;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header ref={header.ref} className={`${styles.header} ${revealClass(header.revealed)}`}>
          <h1 className={styles.heading}>{t('about.aboutMe')}</h1>
          <div className={styles.bioStack}>
            {bioParagraphs.map((paragraph, index) => (
              <p key={paragraph.slice(0, 32)} className={index === 0 ? styles.lead : styles.bio}>
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        {skills.length > 0 && (
          <section
            ref={skillsSection.ref}
            aria-labelledby="skills-title"
            className={`${styles.section} ${revealClass(skillsSection.revealed)}`}
          >
            <h2 id="skills-title" className={styles.sectionTitle}>
              <Code size={18} aria-hidden="true" />
              {t('about.skills')}
            </h2>
            <div className={styles.skillGroups}>
              {skillGroups.map((group) => {
                const groupSkills = skills.filter((skill) => skill.category === group.key);
                if (groupSkills.length === 0) return null;

                return (
                  <div key={group.key} className={styles.skillGroup}>
                    <h3 className={styles.skillGroupTitle}>{t(group.label)}</h3>
                    <div className={styles.skillsGrid}>
                      {groupSkills.map((skill) => (
                        <SkillChip key={skill.id ?? getLocalized(skill.name, lang)} name={getLocalized(skill.name, lang)} category={skill.category} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {experiences.length > 0 && (
          <section
            ref={experienceSection.ref}
            aria-labelledby="experience-title"
            className={`${styles.section} ${revealClass(experienceSection.revealed)}`}
          >
            <h2 id="experience-title" className={styles.sectionTitle}>
              <Briefcase size={18} aria-hidden="true" />
              {t('about.experience')}
            </h2>
            <ol className={styles.timeline}>
              {experiences.map((experience) => (
                <li key={experience.id ?? `${getLocalized(experience.company, lang)}-${experience.startDate}`} className={styles.timelineItem}>
                  <span className={styles.timelineDot} aria-hidden="true" />
                  <div className={styles.timelineCard}>
                    <div className={styles.timelineHeader}>
                      <div>
                        <h3 className={styles.role}>{getLocalized(experience.role, lang)}</h3>
                        <p className={styles.company}>{getLocalized(experience.company, lang)}</p>
                      </div>
                      <span className={styles.period}>
                        {formatPeriod(experience.startDate, experience.endDate, experience.current)}
                      </span>
                    </div>
                    {experience.description && (
                      <p className={styles.description}>{getLocalized(experience.description, lang)}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {education.length > 0 && (
          <section
            ref={educationSection.ref}
            aria-labelledby="education-title"
            className={`${styles.section} ${revealClass(educationSection.revealed)}`}
          >
            <h2 id="education-title" className={styles.sectionTitle}>
              <GraduationCap size={18} aria-hidden="true" />
              {t('about.education')}
            </h2>
            <ol className={styles.timeline}>
              {education.map((item) => (
                <li key={item.id ?? `${getLocalized(item.school, lang)}-${item.startDate}`} className={styles.timelineItem}>
                  <span className={styles.timelineDot} aria-hidden="true" />
                  <div className={styles.timelineCard}>
                    <div className={styles.timelineHeader}>
                      <div>
                        <h3 className={styles.role}>{getLocalized(item.degree, lang)}</h3>
                        <p className={styles.company}>{getLocalized(item.school, lang)}</p>
                      </div>
                      <span className={styles.period}>
                        {formatPeriod(item.startDate, item.endDate, false)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}
