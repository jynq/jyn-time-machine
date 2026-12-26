import { Devices, Logo, Preferences, Quiz, Timeline } from '../parts'
import type { Session } from '../session'
import { Stage } from '../Stage'
import styles from './VariantC.module.scss'

export function VariantC({ session }: { session: Session }) {
  const { texts, era, device, quiz } = session
  return (
    <main className={styles.shell} data-device={device}>
      <h1 className="hidden">{texts.app.title}</h1>
      <div className={styles.full} inert={quiz}>
        <Stage session={session} pins />
      </div>
      <span key={era} className={styles.year} aria-hidden="true">
        {texts.eras[era]}
      </span>
      {quiz && (
        <section className={styles.quiz} aria-label={texts.app.quizOpen}>
          <Quiz session={session} className={styles.question} />
        </section>
      )}
      <div className={styles.dock}>
        <Logo session={session} />
        <Timeline session={session} className={styles.timeline} extra={texts.app.quizShort} />
        <Devices session={session} className={styles.devices} />
        <Preferences session={session} />
      </div>
    </main>
  )
}
