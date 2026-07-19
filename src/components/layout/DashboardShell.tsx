import type { ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import styles from './DashboardShell.module.css';

interface DashboardShellProps {
  section: string;
  onNavigate: (id: string) => void;
  termOpen: boolean;
  onToggleTerm: () => void;
  children?: ReactNode;
}

export default function DashboardShell({ section, onNavigate, termOpen, onToggleTerm, children }: DashboardShellProps) {
  return (
    <div className={styles.app}>
      <Header termOpen={termOpen} onToggleTerm={onToggleTerm} />
      <div className={styles.body}>
        <Sidebar active={section} onSelect={onNavigate} />
        <main className={styles.main}>
          <div key={section} className={styles.sectionEnter}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
