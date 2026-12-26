import { useState } from 'react'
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
import { Stage } from './stage/Stage'

export function App() {
  const { texts } = useLanguage()
  const [eraIndex, setEraIndex] = useState(0)
  const [device, setDevice] = useState<Device>(() =>
    window.matchMedia('(max-width: 600px)').matches ? 'phone' : 'computer',
  )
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
          <Lever eraIndex={eraIndex} onChange={setEraIndex} />
          <div className={styles.side}>
            <Gauge position={eraIndex} stops={ERAS.length} />
            <DeviceSwitch device={device} onChange={setDevice} />
          </div>
        </div>
      </div>
      <main className={styles.main} data-device={device}>
        <Stage eraIndex={eraIndex} device={device} />
      </main>
    </div>
  )
}
