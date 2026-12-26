import { useLayoutEffect, useRef } from 'react'
import { ERAS } from '../eras/eras'
import { useLanguage } from '../i18n/language'
import { stageLayout, type Device } from './layout'
import styles from './Stage.module.scss'
import { useElementSize } from './useElementSize'

export function Stage({ eraIndex, device }: { eraIndex: number; device: Device }) {
  const { texts } = useLanguage()
  const frame = useRef<HTMLDivElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const { Page, phoneLayoutWidth } = ERAS[eraIndex]!
  const { width, height, pageWidth, zoom, border } = stageLayout(device, useElementSize(frame), phoneLayoutWidth)

  useLayoutEffect(() => {
    screen.current!.scrollTop = 0
  }, [eraIndex, device])

  return (
    <div ref={frame} className={styles.frame} data-cased={border > 0 || undefined}>
      <div
        className={styles.device}
        style={{ width: width + border * 2, height: height + border * 2, padding: border }}
      >
        <div ref={screen} className={styles.screen} tabIndex={0} role="region" aria-label={texts.screen}>
          {zoom > 0 && (
            <div className={styles.page} style={{ width: pageWidth, minHeight: height / zoom, zoom }} data-bakery>
              <Page />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
