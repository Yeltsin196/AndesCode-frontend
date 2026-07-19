import styles from './SectionHeader.module.css';

export default function SectionHeader({ icon: Icon, title, subtitle, accent }) {
  return (
    <div className={styles.wrap} style={accent ? { '--accent': accent } : undefined}>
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
