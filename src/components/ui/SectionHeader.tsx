import type { CSSProperties, ComponentType } from 'react';
import styles from './SectionHeader.module.css';

interface IconProps {
  size?: number | string;
  strokeWidth?: number | string;
}

interface SectionHeaderProps {
  icon?: ComponentType<IconProps>;
  title: string;
  subtitle?: string;
  accent?: string;
}

export default function SectionHeader({ icon: Icon, title, subtitle, accent }: SectionHeaderProps) {
  return (
    <div className={styles.wrap} style={accent ? ({ '--accent': accent } as CSSProperties) : undefined}>
      {Icon && (
        <span className={styles.iconWrap}>
          <Icon size={22} strokeWidth={2} />
        </span>
      )}
      <div>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.underline} />
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </div>
  );
}
