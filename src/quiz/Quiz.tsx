import { useId, useRef, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { useLanguage } from '../i18n/language'
import styles from './Quiz.module.scss'
import { resultEra } from './scoring'

const closesOnBackdropClick = 'closedBy' in HTMLDialogElement.prototype

export function Quiz() {
  const { quiz } = useLanguage().texts
  const [answers, setAnswers] = useState<number[]>([])
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const headingId = useId()
  const question = quiz.questions[answers.length]
  const result = question ? null : quiz.results[resultEra(answers)]

  const showStep = (next: number[]) => {
    flushSync(() => setAnswers(next))
    heading.current?.focus()
  }

  const open = () => {
    flushSync(() => setAnswers([]))
    dialog.current!.showModal()
    heading.current?.focus()
  }

  const closeFromBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (closesOnBackdropClick || event.target !== dialog.current) return
    const { left, right, top, bottom } = dialog.current.getBoundingClientRect()
    const inside = event.clientX >= left && event.clientX <= right && event.clientY >= top && event.clientY <= bottom
    if (!inside) dialog.current.close()
  }

  return (
    <>
      <button type="button" className={styles.open} onClick={open}>
        {quiz.open}
      </button>
      <dialog
        ref={dialog}
        className={styles.ticket}
        aria-labelledby={headingId}
        closedby="any"
        onClick={closeFromBackdrop}
      >
        <p>{question ? `${quiz.progress} ${answers.length + 1} ${quiz.of} ${quiz.questions.length}` : quiz.open}</p>
        <h2 ref={heading} id={headingId} tabIndex={-1}>
          {question?.question ?? result?.title}
        </h2>
        {question && (
          <ul key={question.question}>
            {question.answers.map((answer, index) => (
              <li key={answer}>
                <button type="button" onClick={() => showStep([...answers, index])}>
                  {answer}
                </button>
              </li>
            ))}
          </ul>
        )}
        {result && (
          <>
            <p>{result.text}</p>
            <div className={styles.ending}>
              <a href={quiz.contactUrl}>{quiz.contact}</a>
              <button type="button" onClick={() => showStep([])}>
                {quiz.again}
              </button>
            </div>
          </>
        )}
        <form method="dialog">
          <button className={styles.close} aria-label={quiz.close}>
            ×
          </button>
        </form>
      </dialog>
    </>
  )
}
