import { getLocalized } from '@/types';
import type { Skill } from '@/types';
import styles from './styles.module.scss';

interface TechFieldProps {
  skills: Skill[];
  activeStack: string[];
  lang: string;
}

export function TechField({ skills, activeStack, lang }: TechFieldProps) {
  const active = new Set(activeStack);

  return (
    <ul
      id="hero-field"
      className={styles.field}
      data-filtered={activeStack.length > 0}
      aria-hidden="true"
    >
      {skills.map((skill, index) => {
        const name = getLocalized(skill.name, lang);

        return (
          <li
            key={`${name}-${index}`}
            className={styles.tech}
            data-tech={name}
            data-depth={index % 3}
            data-active={active.has(name)}
          >
            {name}
          </li>
        );
      })}
    </ul>
  );
}
