import { forwardRef } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { Loader2 } from 'lucide-react';
import styles from './styles.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  asChild?: boolean;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading = false, asChild = false, disabled, type = 'button', children, className, ...props }, ref) => {
    const classes = `${styles.btn} ${styles[variant]} ${styles[size]} ${loading ? styles.loading : ''} ${className ?? ''}`;

    if (asChild) {
      return (
        <Slot ref={ref} className={classes} {...props}>
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading && <Loader2 size={16} className={styles.spinner} aria-hidden="true" />}
        <span className={`${styles.label} ${loading ? styles.loadingText : ''}`}>{children}</span>
      </button>
    );
  }
);
Button.displayName = 'Button';
