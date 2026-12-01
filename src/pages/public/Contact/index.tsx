import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { IconBrandGithub, IconBrandLinkedin, IconMail, IconSend } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/public/Button';
import { useProfile } from '@/hooks/useProfile';
import styles from './styles.module.scss';

export default function Contact() {
  const { t } = useTranslation();
  const [draftOpened, setDraftOpened] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState('');
  const draftHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const pageHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const wasOpen = useRef(false);
  const { profile } = useProfile();

  const github = profile?.socialGithub ?? 'https://github.com/pamplona007';
  const linkedin = profile?.socialLinkedin ?? 'https://linkedin.com/in/lucaspamplona';
  const email = profile?.socialEmail ?? 'pamplona.developer@gmail.com';

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t('contact.errors.name')),
        email: z.string().email(t('contact.errors.email')),
        message: z.string().min(10, t('contact.errors.message')),
      }),
    [t]
  );

  type ContactForm = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(schema),
    mode: 'onSubmit',
  });

  useEffect(() => {
    if (draftOpened) {
      draftHeadingRef.current?.focus();
    } else if (wasOpen.current) {
      pageHeadingRef.current?.focus();
    }
    wasOpen.current = draftOpened;
  }, [draftOpened]);

  const onSubmit = (data: ContactForm) => {
    const subject = t('contact.mailSubject', { name: data.name });
    const body = `${data.name}\n${data.email}\n\n${data.message}`;
    const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailtoUrl(url);
    setDraftOpened(true);
  };

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div className="container">
          <p className={styles.headerLabel}>{t('nav.contact')}</p>
          <h1 ref={pageHeadingRef} tabIndex={-1} className={styles.pageTitle}>
            {t('contact.title')}
          </h1>
          <p className={styles.subtitle}>{t('contact.subtitle')}</p>
        </div>
      </header>

      <div className="container">
        {draftOpened ? (
          <section className={styles.draft} role="status" aria-labelledby="contact-draft">
            <span className={styles.draftMark} aria-hidden="true">
              <IconMail size={28} stroke={1.5} />
            </span>
            <h2 id="contact-draft" ref={draftHeadingRef} tabIndex={-1} className={styles.draftTitle}>
              {t('contact.draftTitle')}
            </h2>
            <p className={styles.draftText}>{t('contact.draftText')}</p>
            <div className={styles.draftActions}>
              <a href={mailtoUrl} className={styles.draftLink}>
                <IconSend size={16} stroke={1.75} aria-hidden="true" />
                {t('contact.openDraft')}
              </a>
              <Button variant="quiet" onClick={() => setDraftOpened(false)}>
                {t('contact.editMessage')}
              </Button>
            </div>
          </section>
        ) : (
          <div className={styles.layout}>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className={styles.field}>
                <label htmlFor="name" className={styles.label}>
                  {t('contact.name')}
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                  placeholder={t('contact.namePlaceholder')}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  {...register('name')}
                />
                {errors.name && (
                  <span id="name-error" className={styles.error}>
                    {errors.name.message}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="email" className={styles.label}>
                  {t('contact.email')}
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  placeholder={t('contact.emailPlaceholder')}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  {...register('email')}
                />
                {errors.email && (
                  <span id="email-error" className={styles.error}>
                    {errors.email.message}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="message" className={styles.label}>
                  {t('contact.message')}
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                  placeholder={t('contact.messagePlaceholder')}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  {...register('message')}
                />
                {errors.message && (
                  <span id="message-error" className={styles.error}>
                    {errors.message.message}
                  </span>
                )}
              </div>

              <Button type="submit" className={styles.submit}>
                <IconSend size={16} stroke={1.75} aria-hidden="true" />
                {t('contact.send')}
              </Button>
            </form>

            <aside className={styles.aside} aria-labelledby="contact-direct">
              <h2 id="contact-direct" className={styles.asideTitle}>
                {t('contact.infoTitle')}
              </h2>
              <p className={styles.asideText}>{t('contact.infoText')}</p>

              <ul className={styles.channels}>
                <li>
                  <a href={github} target="_blank" rel="noopener noreferrer" className={styles.channel}>
                    <IconBrandGithub size={18} stroke={1.5} aria-hidden="true" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" className={styles.channel}>
                    <IconBrandLinkedin size={18} stroke={1.5} aria-hidden="true" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${email}`} className={styles.channel}>
                    <IconMail size={18} stroke={1.5} aria-hidden="true" />
                    {email}
                  </a>
                </li>
              </ul>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
