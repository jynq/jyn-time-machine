import { useState } from 'react'
import { PRODUCT_KEYS } from '../content'
import { BigLoaf, Ear, Product } from '../drawings'
import type { EraProps } from '../Stage'
import styles from './Era2013.module.scss'

const COLORS = ['#e8604c', '#1b9c93', '#e39a1f']
const FACT_ICONS = ['cheese', 'butter', 'rye'] as const

export function Era2013({ texts, goTo }: EraProps) {
  const { bakery, decor } = texts
  const [slide, setSlide] = useState(0)
  const [menu, setMenu] = useState(false)
  const slides = [bakery.headline, bakery.facts[0], bakery.facts[2]]
  const move = (step: number) => setSlide((slide + step + slides.length) % slides.length)
  const links = [
    [bakery.productsTitle, 'products'],
    [bakery.hoursTitle, 'hours'],
    [bakery.contactTitle, 'contact'],
  ] as const
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.logo} data-morph="logo">
          <Ear />
          {bakery.name}
        </span>
        <button
          type="button"
          className={styles.burger}
          aria-label={decor.menu}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <i />
          <i />
          <i />
        </button>
        <nav data-open={menu || undefined}>
          {links.map(([label, spot]) => (
            <button
              key={spot}
              type="button"
              onClick={() => {
                setMenu(false)
                goTo(spot)
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>
      <section className={styles.carousel} style={{ background: COLORS[slide] }} data-spot="carousel">
        <button type="button" className={styles.arrow} aria-label={decor.previous} onClick={() => move(-1)}>
          ‹
        </button>
        <div className={styles.slide}>
          <div className={styles.picture} data-morph="hero">
            {slide === 0 ? <BigLoaf /> : <Product name={slide === 1 ? 'challah' : 'poppy'} />}
          </div>
          <h2 data-morph="headline" data-spot="headline">
            {slides[slide]}
          </h2>
          <button type="button" className={styles.outline} onClick={() => goTo('products')}>
            {bakery.see}
          </button>
        </div>
        <button type="button" className={styles.arrow} aria-label={decor.next} onClick={() => move(1)}>
          ›
        </button>
        <div className={styles.dots} aria-hidden="true">
          {slides.map((title, index) => (
            <i key={title} data-on={index === slide || undefined} />
          ))}
        </div>
      </section>
      <section className={styles.facts} data-spot="icons">
        {bakery.facts.map((fact, index) => (
          <div key={fact}>
            <span style={{ background: COLORS[index] }}>
              <Product name={FACT_ICONS[index]!} mono={COLORS[index]} />
            </span>
            <h3>{fact}</h3>
          </div>
        ))}
        <p>{bakery.about}</p>
      </section>
      <section className={styles.shelf} data-spot="tables">
        <h3 data-spot="products">{bakery.productsTitle}</h3>
        <ul>
          {PRODUCT_KEYS.map((key, index) => (
            <li key={key}>
              <div style={{ background: COLORS[index % 3] }} data-morph={`product-${key}`}>
                <Product name={key} mono={COLORS[index % 3]} />
              </div>
              <span>{bakery.products[key][0]}</span>
              <strong>{bakery.products[key][1]}</strong>
            </li>
          ))}
        </ul>
      </section>
      <footer className={styles.footer}>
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
            {bakery.phone}
            <br />
            {bakery.email}
          </p>
        </section>
      </footer>
    </div>
  )
}
