import { useState } from 'react'
import { CONTACT, formatHours, formatPrice, HOURS, PRODUCTS } from '../../bakery/bakery'
import { Loaf } from '../../drawings/Loaf'
import { Pixelated } from '../../drawings/Pixelated'
import { Product } from '../../drawings/Product'
import { useLanguage } from '../../i18n/language'
import { scrollToSection, type Section } from '../scrollToSection'
import styles from './Year1998.module.scss'

const VISITOR_NUMBER = '001337'
const FRESH_PRODUCT = 'poppy'
const PRODUCT_ROWS = [PRODUCTS.slice(0, 3), PRODUCTS.slice(3)]

export function Year1998() {
  const { bakery, year1998 } = useLanguage().texts
  const [paused, setPaused] = useState(false)
  const links: [string, Section][] = [
    [bakery.productsTitle, 'products'],
    [bakery.hoursTitle, 'hours'],
    [bakery.contactTitle, 'contact'],
    [year1998.guestbook, 'guestbook'],
    [year1998.mail, 'contact'],
  ]
  return (
    <div className={styles.page}>
      <table className={styles.layout} role="presentation" data-spot="layout">
        <tbody>
          <tr>
            <td colSpan={2} className={styles.welcome}>
              ★ {year1998.welcome} ★
            </td>
          </tr>
          <tr>
            <td className={styles.side}>
              <span className={styles.logo} data-morph="logo">
                {bakery.name}
              </span>
              <hr />
              {links.map(([label, section]) => (
                <button key={label} type="button" className={styles.link} onClick={scrollToSection(section)}>
                  {label}
                </button>
              ))}
              <hr />
              <p className={styles.counter} data-spot="counter">
                {year1998.visitor}
                <span role="img" aria-label={VISITOR_NUMBER}>
                  {[...VISITOR_NUMBER].map((digit, index) => (
                    <b key={index}>{digit}</b>
                  ))}
                </span>
              </p>
              <hr />
              <p className={styles.building}>
                <span />
                {year1998.building}
                <span />
              </p>
            </td>
            <td className={styles.main}>
              <h2 data-morph="headline">{bakery.headline}</h2>
              <div className={styles.loaf} data-paused={paused || undefined}>
                <div data-morph="loaf">
                  <Pixelated width={104} height={80}>
                    <Loaf />
                  </Pixelated>
                </div>
                <button type="button" className={styles.pause} onClick={() => setPaused(!paused)}>
                  {paused ? year1998.play : year1998.pause}
                </button>
              </div>
              <p>{bakery.about}</p>
              <ul>
                {bakery.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <h3 data-section="products">~ {bakery.productsTitle} ~</h3>
              <table className={styles.products} role="presentation">
                <tbody>
                  {PRODUCT_ROWS.map((row, index) => (
                    <tr key={index}>
                      {row.map(({ id, price }) => (
                        <td key={id}>
                          <div data-morph={`product-${id}`}>
                            <Pixelated width={48} height={36}>
                              <Product id={id} />
                            </Pixelated>
                          </div>
                          <u>{bakery.products[id]}</u>
                          <strong>{formatPrice(price)}</strong>
                          {id === FRESH_PRODUCT && <em>{year1998.fresh}</em>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <h3 data-section="hours">~ {bakery.hoursTitle} ~</h3>
              <table className={styles.hours} data-morph="hours">
                <tbody>
                  {HOURS.map((day) => (
                    <tr key={day.id}>
                      <th scope="row">{bakery.days[day.id]}</th>
                      <td>{formatHours(day) ?? bakery.closed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <h3 data-section="contact">~ {bakery.contactTitle} ~</h3>
              <p>
                {CONTACT.address}, tel. {CONTACT.phone}
                <br />
                <u>{CONTACT.email}</u>
              </p>
              <h3 data-section="guestbook">~ {year1998.guestbook} ~</h3>
              <dl className={styles.guests} data-spot="guestbook">
                {year1998.guests.map(([name, message]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{message}</dd>
                  </div>
                ))}
              </dl>
            </td>
          </tr>
          <tr>
            <td colSpan={2} className={styles.foot}>
              {year1998.best}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
