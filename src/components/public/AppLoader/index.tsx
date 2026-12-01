import { createContext, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getLocalized } from '@/types';
import type { Profile, Project, Skill, Experience, Education } from '@/types';
import profileData from '@/data/profile.json';
import projectsData from '@/data/projects.json';
import skillsData from '@/data/skills.json';
import experiencesData from '@/data/experiences.json';
import educationData from '@/data/education.json';
import styles from './styles.module.scss';

export interface PreloadedData {
  profile: Profile | null;
  projects: Project[];
  skills: Skill[];
  experiences: Experience[];
  education: Education[];
  isLoaded: boolean;
}

const EMPTY_DATA: PreloadedData = {
  profile: null,
  projects: [],
  skills: [],
  experiences: [],
  education: [],
  isLoaded: false,
};

const PRELOADED_DATA: PreloadedData = {
  profile: profileData as unknown as Profile,
  projects: projectsData as unknown as Project[],
  skills: skillsData as unknown as Skill[],
  experiences: experiencesData as unknown as Experience[],
  education: educationData as unknown as Education[],
  isLoaded: true,
};

const AppDataContext = createContext<PreloadedData>(EMPTY_DATA);

export function useAppData() {
  return useContext(AppDataContext);
}

type Phase = 'loading' | 'exiting' | 'done';

interface AppLoaderProps {
  children: React.ReactNode;
}

const EXIT_DURATION = 240;

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });
}

export function AppLoader({ children }: AppLoaderProps) {
  const [phase, setPhase] = useState<Phase>('loading');

  useEffect(() => {
    let cancelled = false;

    async function preload() {
      const imageUrls = PRELOADED_DATA.projects.flatMap((project) => {
        const urls: string[] = [];
        if (project.coverImageUrl) urls.push(project.coverImageUrl);
        if (project.screenshots[0]) urls.push(project.screenshots[0]);
        return urls;
      });

      await Promise.all(imageUrls.map(preloadImage));
      if (cancelled) return;

      setPhase('exiting');

      window.setTimeout(() => {
        if (!cancelled) setPhase('done');
      }, EXIT_DURATION);
    }

    preload();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AppDataContext.Provider value={PRELOADED_DATA}>
      <div
        className={`${styles.loaderWrapper} ${phase === 'exiting' ? styles.loaderExiting : ''} ${phase === 'done' ? styles.loaderHidden : ''}`}
        aria-hidden={phase !== 'loading'}
      >
        <LoaderScreen />
      </div>

      {children}
    </AppDataContext.Provider>
  );
}

function LoaderScreen() {
  const { t, i18n } = useTranslation();
  const { profile } = useAppData();
  const name = getLocalized(profile?.name, i18n.language) || 'Lucas Pamplona';

  return (
    <div className={styles.screen}>
      <span className={styles.mark} aria-hidden="true" />
      <p className={styles.word}>{name}</p>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.bar} />
      </span>
      <p className={styles.label}>{t('a11y.loading')}</p>
    </div>
  );
}
