import { ERAS } from '../eras/eras'
import { useLanguage } from '../i18n/language'
import styles from './Lever.module.scss'

export function Lever({ eraIndex, onChange }: { eraIndex: number; onChange: (eraIndex: number) => void }) {
  const { texts } = useLanguage()
  return (
    <div className={styles.lever} style={{ '--stops': ERAS.length }}>
      <input
        type="range"
        min={0}
        max={ERAS.length - 1}
        value={eraIndex}
        aria-label={texts.lever}
        aria-valuetext={ERAS[eraIndex]!.label(texts)}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
      <div className={styles.labels} aria-hidden="true">
        {ERAS.map(({ id, label }, index) => (
          <button
            key={id}
            type="button"
            tabIndex={-1}
            data-current={index === eraIndex || undefined}
            onClick={() => onChange(index)}
          >
            {label(texts)}
          </button>
        ))}
      </div>
    </div>
  )
}
