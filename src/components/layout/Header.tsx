import { SquareTerminal, ChevronDown, ChevronUp } from 'lucide-react';
import styles from './Header.module.css';

interface HeaderProps {
  termOpen: boolean;
  onToggleTerm: () => void;
}

export default function Header({ termOpen, onToggleTerm }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.logo}>NEXAWORKS</span>
        <span className={styles.tag}>Plan Estratégico 2026–2027</span>
      </div>
      <div className={styles.right}>
        <button
          type="button"
          className={`${styles.termBtn} ${termOpen ? styles.open : ''}`}
          onClick={onToggleTerm}
        >
          <SquareTerminal size={15} strokeWidth={2} />
          <span>Terminal · demos en vivo</span>
          {termOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
        </button>
      </div>
    </header>
  );
}
