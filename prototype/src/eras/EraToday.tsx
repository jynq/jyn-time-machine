import { PRODUCT_KEYS } from '../content'
import { BigLoaf, Ear, Product } from '../drawings'
import type { EraProps } from '../Stage'
import styles from './EraToday.module.scss'

function isOpen() {
  const now = new Date()
  const closing = [0, 18, 18, 18, 18, 18, 14][now.getDay()]!
  return now.getHours() >= 6 && now.getHours() < closing
}

export function EraToday({ texts, goTo }: EraProps) {
  const { bakery, decor } = texts
  const open = isOpen()
  return (
    <div className={styles.page}>
      <header>
        <span className={styles.logo} data-morph="logo">
          <Ear />
          {bakery.name}
        </span>
        <nav>
          <button type="button" onClick={() => goTo('products')}>
            {bakery.productsTitle}
          </button>
          <button type="button" onClick={() => goTo('contact')}>
            {bakery.contactTitle}
          </button>
        </nav>
      </header>
      <section className={styles.hero}>
        <div className={styles.lead}>
          <p className={styles.status} data-open={open || undefined} data-spot="status">
            {open ? decor.open : decor.closed}
          </p>
          <h2 data-morph="headline" data-spot="headline">
            {bakery.headline}
          </h2>
          <p>{bakery.about}</p>
        </div>
        <div className={styles.field}>
          <div data-morph="hero">
            <BigLoaf />
          </div>
        </div>
      </section>
      <section className={styles.products} data-spot="products">
        <h3>{bakery.productsTitle}</h3>
        <ul>
          {PRODUCT_KEYS.map((key) => (
            <li key={key}>
              <div data-morph={`product-${key}`}>
                <Product name={key} />
              </div>
              <span>{bakery.products[key][0]}</span>
              <strong>{bakery.products[key][1]}</strong>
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
        <div data-spot="hours">
          <h3>{bakery.hoursTitle}</h3>
          <dl data-morph="hours">
            {bakery.hours.map(([day, time]) => (
              <div key={day}>
                <dt>{day}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-spot="contact">
          <h3>{bakery.contactTitle}</h3>
          <p>
            {bakery.address}
            <br />
            {bakery.email}
          </p>
        </div>
      </section>
      <div className={styles.actions}>
        <button type="button" data-spot="call">
          {bakery.call} <b>{bakery.phone}</b>
        </button>
      </div>
    </div>
  )
}
