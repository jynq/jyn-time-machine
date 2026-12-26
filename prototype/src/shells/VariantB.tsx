import { useEffect, useState } from 'react'
import { ERAS } from '../content'
import { Devices, Logo, Modal, Preferences, Quiz, Timeline } from '../parts'
import type { Session } from '../session'
import { Stage } from '../Stage'
import styles from './VariantB.module.scss'

export function VariantB({ session }: { session: Session }) {
  const { texts, era, device, quiz, setQuiz, goTo } = session
  const { app } = texts
  const [note, setNote] = useState(0)
  useEffect(() => setNote(0), [era])
  const year = era === 'today' ? String(new Date().getFullYear()) : era
  return (
    <div className={styles.machine}>
      <div className={styles.console}>
        <header>
          <Logo session={session} />
          <Preferences session={session} />
        </header>
        <h1>{app.title}</h1>
        <div className={styles.drums} aria-hidden="true">
          {[...year].map((digit, index) => (
            <span key={index}>
              <i style={{ '--digit': Number(digit) }}>
                {[...'0123456789'].map((value) => (
                  <b key={value}>{value}</b>
                ))}
              </i>
            </span>
          ))}
        </div>
        <div className={styles.controls}>
          <Timeline session={session} className={styles.lever} />
          <div className={styles.side}>
            <svg viewBox="0 0 120 70" aria-hidden="true" className={styles.gauge}>
              <path d="M10 62a50 50 0 0 1 100 0Z" />
              {[-66, -22, 22, 66].map((turn) => (
                <path key={turn} d="M60 18v9" transform={`rotate(${turn} 60 62)`} />
              ))}
              <g style={{ transform: `rotate(${ERAS.indexOf(era) * 44 - 66}deg)` }}>
                <path d="M57 62 60 22l3 40Z" />
              </g>
              <circle cx="60" cy="62" r="7" />
            </svg>
            <Devices session={session} className={styles.switch} />
          </div>
        </div>
        <button type="button" className={styles.quizButton} onClick={() => setQuiz(true)}>
          {app.quizOpen}
        </button>
      </div>
      <main className={styles.right}>
        <div className={styles.bezel} data-device={device}>
          <Stage session={session} />
        </div>
        <section className={styles.paper} aria-label={app.changes}>
          <h2>{app.changes}</h2>
          <div className={styles.tabs}>
            {texts.notes[era].map(([spot, title], index) => (
              <button
                key={spot}
                type="button"
                aria-pressed={note === index}
                onClick={() => {
                  setNote(index)
                  goTo.current(spot)
                }}
              >
                {title}
              </button>
            ))}
          </div>
          <p aria-live="polite">
            {device === 'phone' && note === 0 ? texts.phoneNotes[era] : texts.notes[era][note]![2]}
          </p>
        </section>
      </main>
      <Modal open={quiz} close={() => setQuiz(false)} className={styles.ticket} label={app.quizOpen}>
        <button type="button" className={styles.close} aria-label={app.close} onClick={() => setQuiz(false)}>
          ×
        </button>
        <Quiz session={session} />
      </Modal>
    </div>
  )
}
