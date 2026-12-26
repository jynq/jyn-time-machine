import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { CONTACT, formatHours, formatPrice, HOURS, PRODUCTS } from '../../bakery/bakery'
import { Ear } from '../../drawings/Ear'
import { Loaf } from '../../drawings/Loaf'
import { Product } from '../../drawings/Product'
import { useLanguage } from '../../i18n/language'
import { prefersReducedMotion } from '../../stage/motion'
import { scrollToSection, type Section } from '../scrollToSection'
import { introWasSeen, rememberIntro } from './introMemory'
import styles from './Year2008.module.scss'

const INTRO_DURATION = 4200

export function Year2008() {
  const { bakery, year2008 } = useLanguage().texts
  const [intro, setIntro] = useState(() => !introWasSeen() && !prefersReducedMotion())
  const skipButton = useRef<HTMLButtonElement>(null)
  const replayButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!intro) return
    const timer = setTimeout(() => {
      rememberIntro()
      setIntro(false)
    }, INTRO_DURATION)
    return () => clearTimeout(timer)
  }, [intro])

  const startIntro = () => {
    flushSync(() => setIntro(true))
    skipButton.current?.focus()
  }

  const skipIntro = () => {
    rememberIntro()
    flushSync(() => setIntro(false))
    replayButton.current?.focus()
  }

  const links: [string, Section][] = [
    [bakery.productsTitle, 'products'],
    [bakery.hoursTitle, 'hours'],
    [bakery.contactTitle, 'contact'],
  ]

  return (
    <div className={styles.page}>
      {intro && (
        <div className={styles.intro} data-morph="intro">
          <Ear />
          <strong>{bakery.name}</strong>
          <span className={styles.bar}>
            <span style={{ animationDuration: `${INTRO_DURATION}ms` }} />
          </span>
          <p>{year2008.loading}…</p>
          <button ref={skipButton} type="button" className={styles.gloss} onClick={skipIntro}>
            {year2008.skip} »
          </button>
        </div>
      )}
      <div className={styles.box} inert={intro} data-spot="frame">
        <header>
          <span className={styles.logo} data-morph="logo">
            <Ear />
            {bakery.name}
          </span>
          <button ref={replayButton} type="button" className={styles.replay} data-spot="intro" onClick={startIntro}>
            {year2008.replay}
          </button>
        </header>
        <nav>
          {links.map(([label, section]) => (
            <button key={section} type="button" onClick={scrollToSection(section)}>
              {label}
            </button>
          ))}
        </nav>
        <section className={styles.hero}>
          <div>
            <h2 data-morph="headline">{bakery.headline}</h2>
            <p>{bakery.about}</p>
            <button type="button" className={styles.gloss} data-spot="gloss" onClick={scrollToSection('products')}>
              {year2008.see} »
            </button>
          </div>
          <div className={styles.mirror}>
            <div data-morph="loaf">
              <Loaf />
            </div>
            <div className={styles.reflection}>
              <Loaf />
            </div>
          </div>
        </section>
        <h3 data-section="products">{bakery.productsTitle}</h3>
        <ul className={styles.products}>
          {PRODUCTS.map(({ id, price }) => (
            <li key={id}>
              <div className={styles.mirror}>
                <div data-morph={`product-${id}`}>
                  <Product id={id} />
                </div>
                <div className={styles.reflection}>
                  <Product id={id} />
                </div>
              </div>
              <span>{bakery.products[id]}</span>
              <strong>{formatPrice(price)}</strong>
            </li>
          ))}
        </ul>
        <div className={styles.columns}>
          <section data-section="hours">
            <h3>{bakery.hoursTitle}</h3>
            <dl data-morph="hours">
              {HOURS.map((day) => (
                <div key={day.id}>
                  <dt>{bakery.days[day.id]}</dt>
                  <dd>{formatHours(day) ?? bakery.closed}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section data-section="contact">
            <h3>{bakery.contactTitle}</h3>
            <p>
              {CONTACT.address}
              <br />
              tel. {CONTACT.phone}
              <br />
              {CONTACT.email}
            </p>
          </section>
          <section>
            <ul>
              {bakery.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
