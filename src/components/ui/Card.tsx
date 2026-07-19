import type { ReactNode, CSSProperties, ComponentType } from 'react';
import styles from './Card.module.css';

interface IconProps {
  size?: number | string;
  strokeWidth?: number | string;
}

interface CardProps {
  icon?: ComponentType<IconProps>;
  title?: ReactNode;
  accent?: string;
  interactive?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function Card({ icon: Icon, title, accent, interactive, className = '', children }: CardProps) {
  return (
    <div
      className={`${styles.card} ${interactive ? styles.interactive : ''} ${className}`}
      style={accent ? ({ '--accent': accent } as CSSProperties) : undefined}
    >
      {(Icon || title) && (
        <div className={styles.head}>
          {Icon && (
            <span className={styles.iconWrap}>
              <Icon size={18} strokeWidth={2} />
            </span>
          )}
          {title && <h3 className={styles.title}>{title}</h3>}
        </div>
      )}
      {children}
    </div>
  );
}
