import styles from './Card.module.css';

export default function Card({ icon: Icon, title, accent, interactive, className = '', children }) {
  return (
    <div
      className={`${styles.card} ${interactive ? styles.interactive : ''} ${className}`}
      style={accent ? { '--accent': accent } : undefined}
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
