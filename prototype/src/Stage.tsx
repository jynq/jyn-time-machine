import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import type { Era, Texts } from './content'
import { Era1998 } from './eras/Era1998'
import { Era2008 } from './eras/Era2008'
import { Era2013 } from './eras/Era2013'
import { EraToday } from './eras/EraToday'
import type { Session } from './session'
import styles from './Stage.module.scss'

export type EraProps = { texts: Texts; goTo: (spot: string) => void }

const PAGES: Record<Era, (props: EraProps) => ReactNode> = {
  '1998': Era1998,
  '2008': Era2008,
  '2013': Era2013,
  today: EraToday,
}

const PHONE = { width: 375, height: 720, border: 14 }
const canMorph = 'startViewTransition' in Element.prototype

export function Stage({ session, pins = false }: { session: Session; pins?: boolean }) {
  const { era, device, texts, stage } = session
  const frame = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })

  useLayoutEffect(() => {
    const element = frame.current!
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [era, device])

  const phone = device === 'phone'
  const phoneZoom = Math.min(
    1,
    (size.height - 24) / (PHONE.height + PHONE.border * 2),
    (size.width - 24) / (PHONE.width + PHONE.border * 2),
  )
  const screenWidth = phone ? PHONE.width * phoneZoom : size.width
  const old = era === '1998' || era === '2008'
  const pageWidth = phone ? (old ? 980 : PHONE.width) : Math.max(size.width, 1080)
  const zoom = screenWidth / pageWidth
  const Page = PAGES[era]

  const goTo = (spot: string) => {
    const target = scroller.current?.querySelector(`[data-spot="${spot}"]`)
    if (!target) return
    const top = target.getBoundingClientRect().top - scroller.current!.getBoundingClientRect().top
    scroller.current!.scrollBy({
      top: top - 60,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }
  session.goTo.current = (spot) => {
    goTo(spot)
    const target = scroller.current?.querySelector<HTMLElement>(`[data-spot="${spot}"]`)
    scroller.current?.querySelectorAll('[data-lit]').forEach((element) => element.removeAttribute('data-lit'))
    target?.setAttribute('data-lit', '')
  }

  return (
    <div ref={frame} className={styles.frame}>
      {size.width > 0 && (
        <div
          className={phone ? styles.phone : styles.computer}
          style={phone ? { padding: PHONE.border * phoneZoom, borderRadius: 48 * phoneZoom } : undefined}
        >
          <div
            ref={stage as RefObject<HTMLDivElement>}
            className={styles.screen}
            style={
              phone ? { width: screenWidth, height: PHONE.height * phoneZoom, borderRadius: 36 * phoneZoom } : undefined
            }
          >
            <div
              ref={scroller}
              className={styles.scroller}
              tabIndex={0}
              role="region"
              aria-label={texts.app.stage}
              data-stage=""
            >
              <div
                className={styles.page}
                data-morphing={canMorph || undefined}
                style={{ width: pageWidth, zoom, minHeight: (phone ? PHONE.height * phoneZoom : size.height) / zoom }}
              >
                <Page texts={texts} goTo={goTo} />
              </div>
              {pins && (
                <Pins
                  key={`${era}-${device}-${size.width}-${session.language}`}
                  session={session}
                  scroller={scroller}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Pins({ session, scroller }: { session: Session; scroller: RefObject<HTMLDivElement | null> }) {
  const { texts, era } = session
  const notes = texts.notes[era]
  const [places, setPlaces] = useState<{ left: number; top: number; flip: boolean }[]>([])
  const [active, setActive] = useState<number | null>(null)
  useEffect(() => {
    const place = () => {
      const box = scroller.current!
      const origin = box.getBoundingClientRect()
      setPlaces(
        notes.map(([spot]) => {
          const rect = box.querySelector(`[data-spot="${spot}"]`)?.getBoundingClientRect()
          if (!rect) return { left: 0, top: 0, flip: false }
          const left = Math.min(Math.max(rect.right - origin.left + 18, 24), origin.width - 28)
          return { left, top: Math.max(rect.top - origin.top + box.scrollTop, 24), flip: left > origin.width / 2 }
        }),
      )
    }
    const timer = setTimeout(place, 60)
    return () => clearTimeout(timer)
  }, [notes, scroller])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setActive(null)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
  return places.map((place, index) => {
    const [spot, title, body] = notes[index]!
    return (
      <div key={spot} className={styles.pin} style={{ left: place.left, top: place.top }}>
        <button
          type="button"
          aria-expanded={active === index}
          aria-label={title}
          onClick={() => setActive(active === index ? null : index)}
        >
          {index + 1}
        </button>
        {active === index && (
          <div className={styles.note} data-flip={place.flip || undefined}>
            <strong>{title}</strong>
            <p>{body}</p>
          </div>
        )}
      </div>
    )
  })
}
