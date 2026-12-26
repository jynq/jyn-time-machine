import { useState } from 'react'
import { Devices, Logo, Modal, Preferences, Quiz, Timeline } from '../parts'
import type { Session } from '../session'
import { Stage } from '../Stage'
import styles from './VariantA.module.scss'

export function VariantA({ session }: { session: Session }) {
  const { texts, era, device, quiz, setQuiz, goTo } = session
  const { app } = texts
  const [open, setOpen] = useState(false)
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Logo session={session} />
        <div>
          <h1>{app.title}</h1>
          <p>{app.lead}</p>
        </div>
        <Preferences session={session} />
      </header>
      <main className={styles.desk} data-open={open || undefined}>
        <div className={styles.window} data-era={era} data-device={device}>
          {device === 'computer' && (
            <div className={styles.bar} aria-hidden="true">
              <i />
              <i />
              <i />
              <span>podklosem.example</span>
            </div>
          )}
          <div className={styles.view}>
            <Stage session={session} />
          </div>
        </div>
        {open && (
          <aside className={styles.drawer} aria-label={app.changes}>
            <button type="button" className={styles.close} aria-label={app.close} onClick={() => setOpen(false)}>
              ×
            </button>
            <h2>
              {app.changes} <b>{texts.eras[era]}</b>
            </h2>
            {device === 'phone' && <p className={styles.phoneNote}>{texts.phoneNotes[era]}</p>}
            <ol>
              {texts.notes[era].map(([spot, title, body]) => (
                <li key={spot}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <button type="button" onClick={() => goTo.current(spot)}>
                    {app.show}
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        )}
      </main>
      <footer className={styles.dock}>
        <Devices session={session} className={styles.devices} />
        <Timeline session={session} className={styles.timeline} />
        <div className={styles.actions}>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
            {app.changes}
          </button>
          <button type="button" className={styles.primary} onClick={() => setQuiz(true)}>
            {app.quizShort}
          </button>
        </div>
      </footer>
      <Modal open={quiz} close={() => setQuiz(false)} className={styles.modal} label={app.quizOpen}>
        <button type="button" className={styles.close} aria-label={app.close} onClick={() => setQuiz(false)}>
          ×
        </button>
        <Quiz session={session} />
      </Modal>
    </div>
  )
}
