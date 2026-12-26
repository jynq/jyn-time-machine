import { useLanguage } from '../i18n/language'
import { useTheme } from '../theme/useTheme'
import styles from './ThemeToggle.module.scss'

export function ThemeToggle() {
  const { texts } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const label = theme === 'dark' ? texts.toLight : texts.toDark
  return (
    <button type="button" className={styles.toggle} aria-label={label} title={label} onClick={toggleTheme}>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
          </>
        ) : (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        )}
      </svg>
    </button>
  )
}
