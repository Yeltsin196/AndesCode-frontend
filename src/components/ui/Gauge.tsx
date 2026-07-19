import type { CSSProperties } from 'react';
import styles from './Gauge.module.css';

interface GaugeProps {
  label: string;
  value: number;
  max: number;
  sublabel?: string;
  tone?: string;
}

// Barra animada para datos MEDIDOS de verdad (p. ej. conteo de votos).
// No usar para metas/objetivos sin resultado real — para eso está StatBar.
export default function Gauge({ label, value, max, sublabel, tone }: GaugeProps) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className={styles.row} style={tone ? ({ '--tone': tone } as CSSProperties) : undefined}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{sublabel ?? `${value}`}</span>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
