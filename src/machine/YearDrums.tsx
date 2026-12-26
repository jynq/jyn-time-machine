import styles from './YearDrums.module.scss'

const DIGITS = [...'0123456789']

export function YearDrums({ year }: { year: number }) {
  return (
    <div className={styles.drums} aria-hidden="true">
      {[...String(year)].map((digit, index) => (
        <span key={index}>
          <span style={{ '--digit': Number(digit) }}>
            {DIGITS.map((value) => (
              <b key={value}>{value}</b>
            ))}
          </span>
        </span>
      ))}
    </div>
  )
}
