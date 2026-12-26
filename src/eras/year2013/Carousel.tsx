import { useEffect, useState, type ReactNode } from 'react'
import { useLanguage } from '../../i18n/language'
import { prefersReducedMotion } from '../../stage/motion'
import styles from './Year2013.module.scss'

const SLIDE_DURATION = 5000

type Slide = { title: string; color: string; picture: ReactNode }

export function Carousel({ slides, action }: { slides: Slide[]; action: ReactNode }) {
  const { year2013 } = useLanguage().texts
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [held, setHeld] = useState(false)
  const { title, color, picture } = slides[current]!
  const move = (step: number) => setCurrent((current + step + slides.length) % slides.length)

  useEffect(() => {
    if (!playing || held) return
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), SLIDE_DURATION)
    return () => clearTimeout(timer)
  }, [current, playing, held, slides.length])

  return (
    <section
      className={styles.carousel}
      style={{ background: color }}
      data-spot="carousel"
      aria-roledescription={year2013.carousel}
      aria-label={year2013.carousel}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <button type="button" className={styles.arrow} aria-label={year2013.previous} onClick={() => move(-1)}>
        ‹
      </button>
      <div className={styles.slide} aria-live={playing && !held ? 'off' : 'polite'}>
        <div key={current} className={styles.content}>
          <div className={styles.picture} data-morph="loaf">
            {picture}
          </div>
          <h2 data-morph="headline">{title}</h2>
        </div>
        {action}
      </div>
      <button type="button" className={styles.arrow} aria-label={year2013.next} onClick={() => move(1)}>
        ›
      </button>
      <div className={styles.dots}>
        {slides.map((slide, index) => (
          <span key={slide.title} data-current={index === current || undefined} />
        ))}
        <button
          type="button"
          aria-label={playing ? year2013.pause : year2013.play}
          onClick={() => setPlaying(!playing)}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M3 2h4v12H3zM9 2h4v12H9z' : 'M4 2l10 6-10 6z'} />
          </svg>
        </button>
      </div>
    </section>
  )
}
