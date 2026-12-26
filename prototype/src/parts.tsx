import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ERAS, type Era } from './content'
import styles from './parts.module.scss'
import type { Session } from './session'

export function Logo({ session }: { session: Session }) {
  return (
    <a className={styles.logo} href="https://jyn.com.pl/" aria-label={session.texts.app.home}>
      <i>&lt;</i>JYN<i>/&gt;</i>
    </a>
  )
}

export function Preferences({ session }: { session: Session }) {
  const { app } = session.texts
  return (
    <div className={styles.preferences}>
      <div className={styles.languages} role="group" aria-label={app.language}>
        {(['pl', 'en'] as const).map((code) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={session.language === code}
            onClick={() => session.setLanguage(code)}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>
      <button
        type="button"
        className={styles.theme}
        aria-label={session.dark ? app.toLight : app.toDark}
        onClick={session.toggleTheme}
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {session.dark ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
            </>
          ) : (
            <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
          )}
        </svg>
      </button>
    </div>
  )
}

export function Devices({ session, className }: { session: Session; className?: string }) {
  const { app } = session.texts
  return (
    <div className={className} role="group" aria-label={app.device}>
      {(['computer', 'phone'] as const).map((device) => (
        <button
          key={device}
          type="button"
          aria-pressed={session.device === device}
          onClick={() => session.setDevice(device)}
        >
          {app.devices[device]}
        </button>
      ))}
    </div>
  )
}

export function Timeline({ session, className, extra }: { session: Session; className?: string; extra?: string }) {
  const { era, setEra, quiz, setQuiz, texts } = session
  const labels = [...ERAS.map((item) => texts.eras[item]), ...(extra ? [extra] : [])]
  const position = extra && quiz ? ERAS.length : ERAS.indexOf(era)
  const go = (next: number) => {
    if (next === ERAS.length) return setQuiz(true)
    if (extra) setQuiz(false)
    setEra(ERAS[next]!)
  }
  return (
    <div className={className} style={{ '--stops': labels.length, '--position': position }}>
      <input
        type="range"
        min={0}
        max={labels.length - 1}
        step={1}
        value={position}
        aria-label={texts.app.slider}
        aria-valuetext={labels[position]}
        onChange={(event) => go(Number(event.target.value))}
      />
      <div aria-hidden="true">
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            tabIndex={-1}
            data-on={index === position || undefined}
            onClick={() => go(index)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function Modal({
  open,
  close,
  children,
  className,
  label,
}: {
  open: boolean
  close: () => void
  children: ReactNode
  className?: string
  label: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (open) dialog.current?.showModal()
    else dialog.current?.close()
  }, [open])
  return (
    <dialog
      ref={dialog}
      className={className}
      aria-label={label}
      onClose={close}
      onClick={(event) => event.target === dialog.current && close()}
    >
      {open && children}
    </dialog>
  )
}

export function Quiz({ session, className }: { session: Session; className?: string }) {
  const { quiz, app } = session.texts
  const [answers, setAnswers] = useState<number[]>([])
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (answers.length > 0) heading.current?.focus()
  }, [answers.length])
  const question = quiz.questions[answers.length]
  const average = Math.round(answers.reduce((sum, answer) => sum + answer, 0) / quiz.questions.length)
  const era: Era = ERAS[average]!
  return (
    <div className={className} data-result={question ? undefined : era}>
      {question ? (
        <>
          <p>
            {quiz.progress} {answers.length + 1} {quiz.of} {quiz.questions.length}
          </p>
          <h2 ref={heading} tabIndex={-1}>
            {question[0]}
          </h2>
          <ul>
            {question.slice(1).map((answer, index) => (
              <li key={answer}>
                <button type="button" data-era={ERAS[index]} onClick={() => setAnswers([...answers, index])}>
                  {answer}
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <p>{app.quizOpen}</p>
          <h2 ref={heading} tabIndex={-1}>
            {quiz.results[era][0]}
          </h2>
          <p>{quiz.results[era][1]}</p>
          <div className={styles.ending}>
            <a href={quiz.contactUrl} target="_blank" rel="noopener">
              {quiz.contact}
            </a>
            <button type="button" onClick={() => setAnswers([])}>
              {quiz.again}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
