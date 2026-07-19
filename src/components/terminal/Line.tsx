import { useEffect, useState } from 'react';
import styles from './TerminalPanel.module.css';

interface LineProps {
  text: string;
  cls?: string;
  instant?: boolean;
}

export default function Line({ text, cls, instant }: LineProps) {
  const [shown, setShown] = useState(instant ? text : '');
  useEffect(() => {
    if (instant) return;
    let i = 0;
    const step = Math.max(2, Math.round(text.length / 220));
    const t = setInterval(() => {
      i += step;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(t);
    }, 8);
    return () => clearInterval(t);
  }, [text, instant]);
  return <pre className={`${styles.line} ${(cls && (styles as Record<string, string>)[cls]) || ''}`}>{shown}</pre>;
}
