import styles from './styles.module.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div className={`${styles.card} ${hover ? styles.hoverable : ''} ${className ?? ''}`}>
      {children}
    </div>
  );
}
