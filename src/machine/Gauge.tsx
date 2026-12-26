import styles from './Gauge.module.scss'

const SWEEP = 132

export function Gauge({ position, stops }: { position: number; stops: number }) {
  const angle = (stop: number) => (stop / (stops - 1) - 0.5) * SWEEP
  return (
    <svg viewBox="0 0 120 72" className={styles.gauge} aria-hidden="true">
      <path d="M10 62a50 50 0 0 1 100 0Z" />
      {Array.from({ length: stops }, (_, stop) => (
        <path key={stop} d="M60 18v9" transform={`rotate(${angle(stop)} 60 62)`} />
      ))}
      <path className={styles.needle} d="M57 62 60 22l3 40Z" style={{ transform: `rotate(${angle(position)}deg)` }} />
      <circle cx="60" cy="62" r="7" />
    </svg>
  )
}
