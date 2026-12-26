import { PRODUCT_KEYS } from '../content'
import { BigLoaf, Pixelated, Product } from '../drawings'
import type { EraProps } from '../Stage'
import styles from './Era1998.module.scss'

export function Era1998({ texts, goTo }: EraProps) {
  const { bakery, decor } = texts
  const link = (label: string, spot: string) => (
    <button type="button" className={styles.link} onClick={() => goTo(spot)}>
      {label}
    </button>
  )
  return (
    <div className={styles.page}>
      <table className={styles.layout} role="presentation" data-spot="tables">
        <tbody>
          <tr>
            <td colSpan={2} className={styles.welcome}>
              ★ {decor.welcome} ★
            </td>
          </tr>
          <tr>
            <td className={styles.side}>
              <span className={styles.logo} data-morph="logo">
                {bakery.name}
              </span>
              <hr />
              {link(bakery.productsTitle, 'products')}
              {link(bakery.hoursTitle, 'hours')}
              {link(bakery.contactTitle, 'contact')}
              <span data-spot="guestbook">{link(decor.guestbook, 'guestbook')}</span>
              {link(decor.mail, 'contact')}
              <hr />
              <p className={styles.counter} data-spot="counter">
                {decor.visitor}
                <span>
                  {[...'001337'].map((digit, index) => (
                    <b key={index}>{digit}</b>
                  ))}
                </span>
              </p>
              <hr />
              <p className={styles.building}>
                <span />
                {decor.building}
                <span />
              </p>
            </td>
            <td className={styles.main}>
              <h2 data-morph="headline" data-spot="headline">
                {bakery.headline}
              </h2>
              <div className={styles.loaf} data-morph="hero">
                <Pixelated size={[104, 80]}>
                  <BigLoaf />
                </Pixelated>
              </div>
              <p>{bakery.about}</p>
              <ul>
                {bakery.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <h3 data-spot="products">~ {bakery.productsTitle} ~</h3>
              <table className={styles.products}>
                <tbody>
                  {[0, 3].map((start) => (
                    <tr key={start}>
                      {PRODUCT_KEYS.slice(start, start + 3).map((key) => (
                        <td key={key}>
                          <div data-morph={`product-${key}`}>
                            <Pixelated size={[48, 36]}>
                              <Product name={key} />
                            </Pixelated>
                          </div>
                          <u>{bakery.products[key][0]}</u>
                          <strong>{bakery.products[key][1]}</strong>
                          {key === 'poppy' && <em>{decor.fresh}</em>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <h3 data-spot="hours">~ {bakery.hoursTitle} ~</h3>
              <table className={styles.hours} data-morph="hours">
                <tbody>
                  {bakery.hours.map(([day, time]) => (
                    <tr key={day}>
                      <td>{day}</td>
                      <td>{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <h3 data-spot="contact">~ {bakery.contactTitle} ~</h3>
              <p>
                {bakery.address}, tel. {bakery.phone}
                <br />
                <u>{bakery.email}</u>
              </p>
            </td>
          </tr>
          <tr>
            <td colSpan={2} className={styles.foot}>
              {decor.best}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
