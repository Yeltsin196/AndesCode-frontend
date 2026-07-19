import type { CSSProperties } from 'react';
import { SECTIONS } from './sections';
import styles from './Sidebar.module.css';

interface SidebarProps {
  active: string;
  onSelect: (id: string) => void;
}

export default function Sidebar({ active, onSelect }: SidebarProps) {
  return (
    <nav className={styles.sidebar}>
      {SECTIONS.map((s) => {
        const Icon = s.icon;
        const isActive = s.id === active;
        return (
          <button
            key={s.id}
            type="button"
            className={`${styles.item} ${isActive ? styles.active : ''}`}
            style={{ '--accent': s.accent } as CSSProperties}
            onClick={() => onSelect(s.id)}
            aria-current={isActive}
          >
            <Icon size={17} strokeWidth={2} />
            <span>{s.label}</span>
            <span className={styles.dot} />
          </button>
        );
      })}
    </nav>
  );
}
