import { useLanguage } from '../i18n/language'
import styles from './Logo.module.scss'

export function Logo() {
  const { language, texts } = useLanguage()
  return (
    <a
      className={styles.logo}
      href={language === 'pl' ? 'https://jyn.com.pl/' : 'https://jyn.com.pl/en/'}
      aria-label={texts.home}
    >
      <span>&lt;</span>JYN<span>/&gt;</span>
    </a>
  )
}
