import { LANGUAGES, useLanguage } from '../i18n/language'
import styles from './LanguageSwitch.module.scss'

export function LanguageSwitch() {
  const { language, texts, setLanguage } = useLanguage()
  return (
    <div className={styles.languages} role="group" aria-label={texts.language}>
      {LANGUAGES.map((code) => (
        <button key={code} type="button" aria-pressed={language === code} onClick={() => setLanguage(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
