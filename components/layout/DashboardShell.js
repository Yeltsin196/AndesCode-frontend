import Header from './Header';
import Sidebar from './Sidebar';
import styles from './DashboardShell.module.css';

export default function DashboardShell({ section, onNavigate, termOpen, onToggleTerm, children }) {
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
