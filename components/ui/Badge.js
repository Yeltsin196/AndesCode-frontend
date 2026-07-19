import styles from './Badge.module.css';

export default function Badge({ tone, children }) {
  return (
    <span className={styles.badge} style={tone ? { '--tone': tone } : undefined}>
      {children}
    </span>
  );
}
