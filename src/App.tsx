import styles from './App.module.scss'
import { LanguageSwitch } from './controls/LanguageSwitch'
import { Logo } from './controls/Logo'
import { ThemeToggle } from './controls/ThemeToggle'
import { useLanguage } from './i18n/language'

export function App() {
  const { texts } = useLanguage()
  return (
    <div className={styles.machine}>
      <header className={styles.header}>
        <Logo />
        <LanguageSwitch />
        <ThemeToggle />
      </header>
      <main className={styles.main}>
        <h1>{texts.title}</h1>
        <p>{texts.lead}</p>
      </main>
    </div>
  )
}
