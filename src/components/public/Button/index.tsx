import { forwardRef } from 'react';
import { IconLoader2 } from '@tabler/icons-react';
import styles from './styles.module.scss';

type ButtonVariant = 'solid' | 'quiet';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'solid', loading, disabled, children, className, ...props }, ref) => {
    const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ');

    return (
      <button
        ref={ref}
        type={props.type ?? 'button'}
        className={classes}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading && <IconLoader2 size={16} stroke={1.75} className={styles.spinner} aria-hidden="true" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
