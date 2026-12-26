import { useRef, useState } from 'react'
import styles from './App.module.scss'
import { LanguageSwitch } from './controls/LanguageSwitch'
import { Logo } from './controls/Logo'
import { ThemeToggle } from './controls/ThemeToggle'
import { ERAS } from './eras/eras'
import { useLanguage } from './i18n/language'
import { DeviceSwitch } from './machine/DeviceSwitch'
import { Gauge } from './machine/Gauge'
import { Lever } from './machine/Lever'
import { YearDrums } from './machine/YearDrums'
import type { Device } from './stage/layout'
import { morph } from './stage/motion'
import { Stage } from './stage/Stage'

export function App() {
  const { texts } = useLanguage()
  const [eraIndex, setEraIndex] = useState(0)
  const [shownEraIndex, setShownEraIndex] = useState(eraIndex)
  const scope = useRef<HTMLDivElement>(null)
  const [device, setDevice] = useState<Device>(() =>
    window.matchMedia('(max-width: 600px)').matches ? 'phone' : 'computer',
  )

  const travel = (next: number) => {
    if (next === eraIndex) return
    setEraIndex(next)
    morph(scope.current, () => setShownEraIndex(next))
  }

  return (
    <div className={styles.machine}>
      <div className={styles.console}>
        <header className={styles.header}>
          <Logo />
          <LanguageSwitch />
          <ThemeToggle />
        </header>
        <div className={styles.name}>
          <h1>{texts.title}</h1>
          <p>{texts.lead}</p>
        </div>
        <YearDrums year={ERAS[eraIndex]!.year} />
        <div className={styles.controls}>
          <Lever eraIndex={eraIndex} onChange={travel} />
          <div className={styles.side}>
            <Gauge position={eraIndex} stops={ERAS.length} />
            <DeviceSwitch device={device} onChange={setDevice} />
          </div>
        </div>
      </div>
      <main className={styles.main} data-device={device}>
        <Stage eraIndex={shownEraIndex} device={device} scope={scope} />
      </main>
    </div>
  )
}
