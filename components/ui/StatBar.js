import styles from './StatBar.module.css';

// Muestra una META del plan, no un resultado medido (el plan aún no se
// ejecuta). Cuando hay metaValor se dibuja solo un marcador objetivo sobre
// el track — nunca se rellena una barra de "progreso actual" inventado.
export default function StatBar({ nombre, meta, metaValor }) {
  return (
    <div className={styles.row}>
      <div className={styles.top}>
        <span className={styles.nombre}>{nombre}</span>
        <span className={styles.meta}>{meta}</span>
      </div>
      {typeof metaValor === 'number' && (
        <div className={styles.track}>
          <span className={styles.marker} style={{ left: `${metaValor}%` }}>
            <span className={styles.markerLabel} style={{ left: '50%' }}>
              meta
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
