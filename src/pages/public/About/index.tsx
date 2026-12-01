import { useTranslation } from 'react-i18next';
import { Reveal } from '@/components/public/Reveal';
import { SkillGroups } from '@/components/public/SkillGroups';
import { useAboutData } from '@/hooks/useAboutData';
import { getLocalized } from '@/types';
import styles from './styles.module.scss';

const SECTION_INDEX = {
  profile: '01',
  experience: '02',
  education: '03',
  skills: '04',
};

function formatPeriod(startDate: string, endDate: string | null, current: boolean, presentLabel: string) {
  const start = startDate.slice(0, 4);
  if (current) return `${start} — ${presentLabel}`;
  if (!endDate) return start;
  return `${start} — ${endDate.slice(0, 4)}`;
}

export default function About() {
  const { i18n, t } = useTranslation();
  const lang = i18n.language;
  const { profile, experiences, education, skills } = useAboutData();

  const bio = getLocalized(profile?.bio, lang);
  const paragraphs = bio.split(/\n\s*\n/).filter((paragraph) => paragraph.trim().length > 0);

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div className="container">
          <p className={styles.headerLabel}>{t('nav.about')}</p>
          <h1 className={styles.pageTitle}>{t('about.aboutMe')}</h1>
        </div>
      </header>

      <div className="container">
        {paragraphs.length > 0 && (
          <Reveal>
            <section className={styles.section} aria-labelledby="about-profile">
              <div className={styles.sectionHead}>
                <p className={styles.index}>{SECTION_INDEX.profile}</p>
                <h2 id="about-profile" className={styles.sectionTitle}>
                  {t('about.profileLabel')}
                </h2>
              </div>
              <div className={styles.prose}>
                {paragraphs.map((paragraph, position) => (
                  <p key={position} className={position === 0 ? styles.lead : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {experiences.length > 0 && (
          <Reveal>
            <section className={styles.section} aria-labelledby="about-experience">
              <div className={styles.sectionHead}>
                <p className={styles.index}>{SECTION_INDEX.experience}</p>
                <h2 id="about-experience" className={styles.sectionTitle}>
                  {t('about.experience')}
                </h2>
              </div>
              <ol className={styles.entries}>
                {experiences.map((experience) => (
                  <li key={experience.id ?? experience.company.en} className={styles.entry}>
                    <p className={styles.period}>
                      {formatPeriod(experience.startDate, experience.endDate, experience.current, t('about.present'))}
                    </p>
                    <div>
                      <h3 className={styles.entryTitle}>{getLocalized(experience.role, lang)}</h3>
                      <p className={styles.entryOrg}>{getLocalized(experience.company, lang)}</p>
                      {experience.description && (
                        <p className={styles.entryText}>{getLocalized(experience.description, lang)}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        )}

        {education.length > 0 && (
          <Reveal>
            <section className={styles.section} aria-labelledby="about-education">
              <div className={styles.sectionHead}>
                <p className={styles.index}>{SECTION_INDEX.education}</p>
                <h2 id="about-education" className={styles.sectionTitle}>
                  {t('about.education')}
                </h2>
              </div>
              <ol className={styles.entries}>
                {education.map((item) => (
                  <li key={`${item.school.en}-${item.degree.en}`} className={styles.entry}>
                    <p className={styles.period}>
                      {formatPeriod(item.startDate, item.endDate, false, t('about.present'))}
                    </p>
                    <div>
                      <h3 className={styles.entryTitle}>{getLocalized(item.degree, lang)}</h3>
                      <p className={styles.entryOrg}>
                        {getLocalized(item.field, lang)} · {getLocalized(item.school, lang)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        )}

        {skills.length > 0 && (
          <Reveal>
            <section className={styles.section} aria-labelledby="about-skills">
              <div className={styles.sectionHead}>
                <p className={styles.index}>{SECTION_INDEX.skills}</p>
                <h2 id="about-skills" className={styles.sectionTitle}>
                  {t('about.skills')}
                </h2>
              </div>
              <SkillGroups skills={skills} />
            </section>
          </Reveal>
        )}
      </div>
    </div>
  );
}
