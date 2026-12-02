import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Github, Linkedin, Mail, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/public/Button';
import { useContact } from '@/hooks/useContact';
import { useProfile } from '@/hooks/useProfile';
import { useReveal } from '@/hooks/useReveal';
import { trackPageView } from '@/services/analytics';
import styles from './styles.module.css';

export default function Contact() {
  const { t, i18n } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [returning, setReturning] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const formSection = useReveal<HTMLDivElement>();
  const infoSection = useReveal<HTMLDivElement>();
  const { profile } = useProfile();

  const github = profile?.socialGithub ?? 'https://github.com/pamplona007';
  const linkedin = profile?.socialLinkedin ?? 'https://linkedin.com/in/lucaspamplona';
  const email = profile?.socialEmail ?? 'pamplona.developer@gmail.com';
  const { submitContact, loading } = useContact(email);

  const contactSchema = useMemo(() => z.object({
    name: z.string().trim().min(2, t('contact.errors.name')),
    email: z.string().trim().email(t('contact.errors.email')),
    message: z.string().trim().min(10, t('contact.errors.message')).max(2000, t('contact.errors.messageMax')),
  }), [t]);

  type ContactForm = z.infer<typeof contactSchema>;

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitted },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const { ref: nameFieldRef, ...nameField } = register('name');

  useEffect(() => {
    trackPageView('/contact');
  }, []);

  useEffect(() => {
    if (isSubmitted) {
      void trigger();
    }
  }, [i18n.language, isSubmitted, trigger]);

  useEffect(() => {
    if (submitted) {
      successRef.current?.focus();
      return;
    }

    if (returning) {
      nameInputRef.current?.focus();
      setReturning(false);
    }
  }, [submitted, returning]);

  const startAnother = () => {
    setServerError(null);
    setReturning(true);
    setSubmitted(false);
    reset();
  };

  const onSubmit = async (data: ContactForm) => {
    try {
      setServerError(null);
      await submitContact(data);
      setSubmitted(true);
      reset();
    } catch {
      setServerError(t('contact.errorGeneric'));
    }
  };

  if (submitted) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.success} role="status">
            <div className={styles.successIcon}>
              <CheckCircle size={40} aria-hidden="true" />
            </div>
            <h1 ref={successRef} tabIndex={-1} className={styles.successTitle}>{t('contact.successTitle')}</h1>
            <p className={styles.successText}>{t('contact.successText')}</p>
            <a href={`mailto:${email}`} className={styles.successEmail}>{email}</a>
            <Button variant="ghost" onClick={startAnother}>
              {t('contact.sendAnother')}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div ref={formSection.ref} className={`${styles.formSection} reveal ${formSection.revealed ? 'is-visible' : ''}`}>
            <h1 id="contact-title" className={styles.heading}>{t('contact.title')}</h1>
            <p className={styles.subheading}>{t('contact.subtitle')}</p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className={styles.form}
              aria-labelledby="contact-title"
              noValidate
            >
              <div className={styles.field}>
                <label htmlFor="name" className={styles.label}>{t('contact.name')}</label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-required="true"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                  placeholder={t('contact.namePlaceholder')}
                  ref={(node) => {
                    nameFieldRef(node);
                    nameInputRef.current = node;
                  }}
                  {...nameField}
                />
                {errors.name && (
                  <span id="name-error" className={styles.error} role="alert">{errors.name.message}</span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="email" className={styles.label}>{t('contact.email')}</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-required="true"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  placeholder={t('contact.emailPlaceholder')}
                  {...register('email')}
                />
                {errors.email && (
                  <span id="email-error" className={styles.error} role="alert">{errors.email.message}</span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="message" className={styles.label}>{t('contact.message')}</label>
                <textarea
                  id="message"
                  rows={6}
                  maxLength={2000}
                  required
                  aria-required="true"
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                  placeholder={t('contact.messagePlaceholder')}
                  {...register('message')}
                />
                {errors.message && (
                  <span id="message-error" className={styles.error} role="alert">{errors.message.message}</span>
                )}
              </div>

              {serverError && <div className={styles.serverError} role="alert">{serverError}</div>}

              <Button type="submit" variant="primary" size="lg" loading={loading} className={styles.submit}>
                <Send size={16} aria-hidden="true" />
                {t('contact.send')}
              </Button>
            </form>
          </div>

          <aside ref={infoSection.ref} className={`${styles.infoPanel} reveal ${infoSection.revealed ? 'is-visible' : ''}`}>
            <h2 className={styles.infoTitle}>{t('contact.infoTitle')}</h2>
            <p className={styles.infoText}>{t('contact.infoText')}</p>
            <div className={styles.infoLinks}>
              <a href={github} target="_blank" rel="noopener noreferrer" className={styles.infoLink}>
                <Github size={20} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className={styles.infoLink}>
                <Linkedin size={20} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a href={`mailto:${email}`} className={styles.infoLink}>
                <Mail size={20} aria-hidden="true" />
                <span>{email}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
