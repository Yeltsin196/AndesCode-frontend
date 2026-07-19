import type { ReactNode, CSSProperties } from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  tone?: string;
  children?: ReactNode;
}

export default function Badge({ tone, children }: BadgeProps) {
  return (
    <span className={styles.badge} style={tone ? ({ '--tone': tone } as CSSProperties) : undefined}>
      {children}
    </span>
  );
}
