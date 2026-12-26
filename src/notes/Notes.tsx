import { useId, useState, type FocusEvent } from 'react'
import type { EraId } from '../eras/eras'
import { useLanguage } from '../i18n/language'
import type { Device } from '../stage/layout'
import type { Highlight } from '../stage/Stage'
import styles from './Notes.module.scss'

type NotesProps = {
  eraId: EraId
  device: Device
  highlight: Highlight | null
  onHighlight: (highlight: Highlight | null) => void
}

export function Notes({ eraId, device, highlight, onHighlight }: NotesProps) {
  const { texts } = useLanguage()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const phoneNotes = device === 'phone' ? [{ spot: null, title: texts.onPhone, text: texts.phoneNotes[eraId] }] : []
  const notes = [...phoneNotes, ...texts.notes[eraId]]
  const current = notes.find(({ spot }) => spot === highlight?.spot) ?? notes[0]!

  const closeWhenLeft = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget
    if (next && !event.currentTarget.contains(next) && !next.closest('header')) setOpen(false)
  }

  return (
    <div className={styles.notes} onBlur={closeWhenLeft}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        {texts.changes}
      </button>
      <section id={panelId} className={styles.paper} data-open={open || undefined} aria-label={texts.changes}>
        <h2>{texts.changes}</h2>
        <div className={styles.titles}>
          {notes.map((note) => (
            <button
              key={note.title}
              type="button"
              aria-pressed={note === current}
              onClick={() => onHighlight(note.spot === null ? null : { spot: note.spot })}
            >
              {note.title}
            </button>
          ))}
        </div>
        <p aria-live="polite">{current.text}</p>
      </section>
    </div>
  )
}
