import { useLanguage } from '../i18n/language'
import type { Device } from '../stage/layout'
import styles from './DeviceSwitch.module.scss'

const DEVICES: Device[] = ['computer', 'phone']

export function DeviceSwitch({ device, onChange }: { device: Device; onChange: (device: Device) => void }) {
  const { texts } = useLanguage()
  return (
    <div className={styles.switch} role="group" aria-label={texts.device}>
      {DEVICES.map((option) => (
        <button key={option} type="button" aria-pressed={device === option} onClick={() => onChange(option)}>
          {texts.devices[option]}
        </button>
      ))}
    </div>
  )
}
