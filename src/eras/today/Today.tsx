import { useState } from 'react'
import { CONTACT, formatHours, formatPrice, HOURS, isOpen, PRODUCTS } from '../../bakery/bakery'
import { Ear } from '../../drawings/Ear'
import { Loaf } from '../../drawings/Loaf'
import { Product } from '../../drawings/Product'
import { useLanguage } from '../../i18n/language'
import { scrollToSection } from '../scrollToSection'
import styles from './Today.module.scss'

export function Today() {
  const { bakery, modern } = useLanguage().texts
  const [open] = useState(() => isOpen(new Date()))
  return (
    <div className={styles.page} data-spot="theme">
      <header>
        <span className={styles.logo} data-morph="logo">
          <Ear />
          {bakery.name}
        </span>
        <nav>
          <button type="button" onClick={scrollToSection('products')}>
            {bakery.productsTitle}
          </button>
          <button type="button" onClick={scrollToSection('contact')}>
            {bakery.contactTitle}
          </button>
        </nav>
      </header>
      <section className={styles.hero}>
        <div className={styles.lead}>
          <p className={styles.status} data-open={open || undefined} data-spot="status">
            {open ? modern.open : modern.closed}
          </p>
          <h2 data-morph="headline">{bakery.headline}</h2>
          <p>{bakery.about}</p>
        </div>
        <div className={styles.field}>
          <div data-morph="loaf">
            <Loaf />
          </div>
        </div>
      </section>
      <section className={styles.products} data-section="products">
        <h3>{bakery.productsTitle}</h3>
        <ul className={styles.shelf}>
          {PRODUCTS.map(({ id, price }) => (
            <li key={id}>
              <div data-morph={`product-${id}`}>
                <Product id={id} />
              </div>
              <span>{bakery.products[id]}</span>
              <strong>{formatPrice(price)}</strong>
            </li>
          ))}
        </ul>
        <ul className={styles.facts}>
          {bakery.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>
      <section className={styles.visit}>
        <div data-section="hours">
          <h3>{bakery.hoursTitle}</h3>
          <dl data-morph="hours">
            {HOURS.map((day) => (
              <div key={day.id}>
                <dt>{bakery.days[day.id]}</dt>
                <dd>{formatHours(day) ?? bakery.closed}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-section="contact">
          <h3>{bakery.contactTitle}</h3>
          <p>
            {CONTACT.address}
            <br />
            {CONTACT.email}
          </p>
        </div>
      </section>
      <div className={styles.actions}>
        <button type="button" data-spot="call" onClick={scrollToSection('contact')}>
          {modern.call} <b>{CONTACT.phone}</b>
        </button>
      </div>
    </div>
  )
}
