import { useTranslation } from 'react-i18next';
import { getLocalized } from '@/types';
import type { Skill } from '@/types';
import styles from './styles.module.scss';

const CATEGORIES: Skill['category'][] = ['frontend', 'backend', 'devops', 'tools'];

interface SkillGroupsProps {
  skills: Skill[];
}

export function SkillGroups({ skills }: SkillGroupsProps) {
  const { i18n, t } = useTranslation();
  const lang = i18n.language;

  return (
    <div className={styles.grid}>
      {CATEGORIES.map((category) => {
        const categorySkills = skills.filter((skill) => skill.category === category);
        if (categorySkills.length === 0) return null;

        return (
          <div key={category} className={styles.group}>
            <h3 className={styles.groupTitle}>{t(`skills.${category}`)}</h3>
            <ul className={styles.list}>
              {categorySkills.map((skill) => (
                <li key={getLocalized(skill.name, lang)}>{getLocalized(skill.name, lang)}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
