import { useEffect, useState } from 'react'
import { PRODUCT_KEYS } from '../content'
import { BigLoaf, Ear, Product } from '../drawings'
import type { EraProps } from '../Stage'
import styles from './Era2008.module.scss'

const INTRO_MS = 4200

export function Era2008({ texts, goTo }: EraProps) {
  const { bakery, decor } = texts
  const [intro, setIntro] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (!intro) return
    const timer = setTimeout(() => setIntro(false), INTRO_MS)
    return () => clearTimeout(timer)
  }, [intro])
  return (
    <div className={styles.page}>
      {intro && (
        <div className={styles.intro} data-morph="intro">
          <Ear mono="#ffe08a" />
          <strong>{bakery.name}</strong>
          <span className={styles.bar}>
            <i style={{ animationDuration: `${INTRO_MS}ms` }} />
          </span>
          <p>{decor.loading}…</p>
          <button type="button" className={styles.gloss} onClick={() => setIntro(false)}>
            {decor.skip} »
          </button>
        </div>
      )}
      <div className={styles.box} data-spot="tables">
        <header>
          <span className={styles.logo} data-morph="logo">
            <Ear mono="#ffe9ad" />
            {bakery.name}
          </span>
          <button type="button" className={styles.replay} data-spot="intro" onClick={() => setIntro(true)}>
            {decor.replay}
          </button>
        </header>
        <nav data-spot="gloss">
          {[
            [bakery.productsTitle, 'products'],
            [bakery.hoursTitle, 'hours'],
            [bakery.contactTitle, 'contact'],
          ].map(([label, spot]) => (
            <button key={spot} type="button" onClick={() => goTo(spot!)}>
              {label}
            </button>
          ))}
        </nav>
        <section className={styles.hero}>
          <div>
            <h2 data-morph="headline" data-spot="headline">
              {bakery.headline}
            </h2>
            <p>{bakery.about}</p>
            <button type="button" className={styles.gloss} onClick={() => goTo('products')}>
              {bakery.see} »
            </button>
          </div>
          <div className={styles.mirror}>
            <div data-morph="hero">
              <BigLoaf />
            </div>
            <BigLoaf className={styles.reflection} />
          </div>
        </section>
        <h3 data-spot="products">{bakery.productsTitle}</h3>
        <ul className={styles.products}>
          {PRODUCT_KEYS.map((key) => (
            <li key={key}>
              <div className={styles.mirror}>
                <div data-morph={`product-${key}`}>
                  <Product name={key} />
                </div>
                <Product name={key} className={styles.reflection} />
              </div>
              <span>{bakery.products[key][0]}</span>
              <strong>{bakery.products[key][1]}</strong>
            </li>
          ))}
        </ul>
        <div className={styles.columns}>
          <section data-spot="hours">
            <h3>{bakery.hoursTitle}</h3>
            <dl data-morph="hours">
              {bakery.hours.map(([day, time]) => (
                <div key={day}>
                  <dt>{day}</dt>
                  <dd>{time}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section data-spot="contact">
            <h3>{bakery.contactTitle}</h3>
            <p>
              {bakery.address}
              <br />
              tel. {bakery.phone}
              <br />
              {bakery.email}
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
