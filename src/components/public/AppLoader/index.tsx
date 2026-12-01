import { createContext, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Profile, Project, Skill, Experience, Education } from '@/types';
import profileData from '@/data/profile.json';
import projectsData from '@/data/projects.json';
import skillsData from '@/data/skills.json';
import experiencesData from '@/data/experiences.json';
import educationData from '@/data/education.json';
import styles from './styles.module.css';

export interface PreloadedData {
  profile: Profile | null;
  projects: Project[];
  skills: Skill[];
  experiences: Experience[];
  education: Education[];
  isLoaded: boolean;
}

const emptyData: PreloadedData = {
  profile: null,
  projects: [],
  skills: [],
  experiences: [],
  education: [],
  isLoaded: false,
};

const AppDataContext = createContext<PreloadedData>(emptyData);

export function useAppData() {
  return useContext(AppDataContext);
}

type Phase = 'loading' | 'exiting' | 'done';

interface AppLoaderProps {
  children: React.ReactNode;
}

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function AppLoader({ children }: AppLoaderProps) {
  const [data, setData] = useState<PreloadedData | null>(null);
  const [phase, setPhase] = useState<Phase>('loading');
  const [pageVisible, setPageVisible] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let exitTimer: number | undefined;

    async function preload() {
      const loadedProjects = projectsData as unknown as Project[];

      const imageUrls = loadedProjects.flatMap((project): string[] => {
        const urls: string[] = [];
        if (project.coverImageUrl) urls.push(project.coverImageUrl);
        if (project.screenshots[0]) urls.push(project.screenshots[0]);
        return urls;
      });

      await Promise.all(imageUrls.map(preloadImage));

      if (cancelled) return;

      setData({
        profile: profileData as unknown as Profile,
        projects: loadedProjects,
        skills: skillsData as unknown as Skill[],
        experiences: experiencesData as unknown as Experience[],
        education: educationData as unknown as Education[],
        isLoaded: true,
      });

      setPageVisible(true);
      setPhase('exiting');

      exitTimer = window.setTimeout(() => {
        setPhase('done');
      }, 450);
    }

    preload();

    return () => {
      cancelled = true;
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, []);

  return (
    <AppDataContext.Provider value={data ?? emptyData}>
      {phase !== 'done' && (
        <div className={`${styles.loaderWrapper} ${phase === 'exiting' ? styles.loaderExiting : ''}`} aria-hidden={phase === 'exiting'}>
          <LoaderScreen />
        </div>
      )}

      <div className={`${styles.pageWrapper} ${pageVisible ? styles.pageVisible : ''}`}>
        {children}
      </div>
    </AppDataContext.Provider>
  );
}

function LoaderScreen() {
  const { t } = useTranslation();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((value) => value + 1), 120);
    return () => window.clearInterval(id);
  }, []);

  const activeDots = Math.floor((tick % 20) / 7);

  return (
    <div className={styles.screen} role="status">
      <span className="sr-only">{t('a11y.loading')}</span>

      <div className={styles.orbContainer} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
      </div>

      <div className={styles.grain} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.mark} aria-hidden="true">
          <span className={styles.markChar} style={{ animationDelay: '0ms' }}>L</span>
          <span className={styles.markChar} style={{ animationDelay: '120ms' }}>P</span>
        </div>

        <p className={styles.name} aria-hidden="true">Lucas Pamplona</p>

        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressBar} />
        </div>

        <p className={styles.progressText} aria-hidden="true">
          {Array.from({ length: 3 }).map((_, index) => (
            <span
              key={index}
              className={styles.dot}
              style={{ opacity: index <= activeDots ? 1 : 0.25 }}
            />
          ))}
          <span className={styles.loadingLabel}>{t('a11y.loading')}</span>
        </p>
      </div>

      <div className={styles.cornerTL} aria-hidden="true" />
      <div className={styles.cornerBR} aria-hidden="true" />
    </div>
  );
}
