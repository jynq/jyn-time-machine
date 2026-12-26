import { useLayoutEffect, useRef, type Ref } from 'react'
import { ERAS } from '../eras/eras'
import { useLanguage } from '../i18n/language'
import { stageLayout, type Device } from './layout'
import styles from './Stage.module.scss'
import { useElementSize } from './useElementSize'

type StageProps = { eraIndex: number; device: Device; scope: Ref<HTMLDivElement> }

export function Stage({ eraIndex, device, scope }: StageProps) {
  const { texts } = useLanguage()
  const frame = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const { Page, phoneLayoutWidth } = ERAS[eraIndex]!
  const { width, height, pageWidth, zoom, border } = stageLayout(device, useElementSize(frame), phoneLayoutWidth)

  useLayoutEffect(() => {
    scroller.current!.scrollTop = 0
  }, [eraIndex, device])

  return (
    <div ref={frame} className={styles.frame} data-cased={border > 0 || undefined}>
      <div
        className={styles.device}
        style={{ width: width + border * 2, height: height + border * 2, padding: border }}
      >
        <div ref={scope} className={styles.screen}>
          <div ref={scroller} className={styles.scroller} tabIndex={0} role="region" aria-label={texts.screen}>
            {zoom > 0 && (
              <div className={styles.page} style={{ width: pageWidth, minHeight: height / zoom, zoom }} data-bakery>
                <Page />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
