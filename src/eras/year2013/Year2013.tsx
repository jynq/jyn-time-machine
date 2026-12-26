import { useState } from 'react'
import { CONTACT, formatHours, formatPrice, HOURS, PRODUCTS } from '../../bakery/bakery'
import { Ear } from '../../drawings/Ear'
import { Loaf } from '../../drawings/Loaf'
import { Product } from '../../drawings/Product'
import { useLanguage } from '../../i18n/language'
import { scrollToSection, type Section } from '../scrollToSection'
import { Carousel } from './Carousel'
import styles from './Year2013.module.scss'

const COLORS = ['#c9452f', '#15827a', '#a36500'] as const
const FACT_ICONS = ['cheese', 'butter', 'rye'] as const

export function Year2013() {
  const { bakery, year2013 } = useLanguage().texts
  const [menuOpen, setMenuOpen] = useState(false)
  const links: [string, Section][] = [
    [bakery.productsTitle, 'products'],
    [bakery.hoursTitle, 'hours'],
    [bakery.contactTitle, 'contact'],
  ]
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
          aria-label={year2013.menu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav data-open={menuOpen || undefined}>
          {links.map(([label, section]) => (
            <button
              key={section}
              type="button"
              onClick={(event) => {
                scrollToSection(section)(event)
                setMenuOpen(false)
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>
      <Carousel
        slides={[
          { title: bakery.headline, color: COLORS[0], picture: <Loaf /> },
          { title: bakery.facts[0]!, color: COLORS[1], picture: <Product id="challah" /> },
          { title: bakery.facts[2]!, color: COLORS[2], picture: <Product id="poppy" /> },
        ]}
        action={
          <button type="button" className={styles.outline} onClick={scrollToSection('products')}>
            {year2013.see}
          </button>
        }
      />
      <section className={styles.facts} data-spot="icons">
        {FACT_ICONS.map((icon, index) => (
          <div key={icon}>
            <span style={{ background: COLORS[index] }}>
              <Product id={icon} mono={COLORS[index]} />
            </span>
            <h3>{bakery.facts[index]}</h3>
          </div>
        ))}
        <p>{bakery.about}</p>
      </section>
      <section className={styles.shelf} data-section="products" data-spot="columns">
        <h3>{bakery.productsTitle}</h3>
        <ul>
          {PRODUCTS.map(({ id, price }, index) => {
            const color = COLORS[index % COLORS.length]
            return (
              <li key={id}>
                <div style={{ background: color }} data-morph={`product-${id}`}>
                  <Product id={id} mono={color} />
                </div>
                <span>{bakery.products[id]}</span>
                <strong>{formatPrice(price)}</strong>
              </li>
            )
          })}
        </ul>
      </section>
      <footer className={styles.footer}>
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
            {CONTACT.phone}
            <br />
            {CONTACT.email}
          </p>
        </section>
      </footer>
    </div>
  )
}
