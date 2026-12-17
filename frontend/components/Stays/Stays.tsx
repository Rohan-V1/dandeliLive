import Link from "next/link";
import styles from "./Stays.module.css";
import { formatPrice, stays } from "./stayData";

const lowest = Math.min(...stays.map((stay) => stay.minPrice));

export default function Stays() {
  return (
    <section className={styles.stays} id="stays" aria-labelledby="stays-title">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>WHERE TO STAY</p>
          <h2 id="stays-title">Choose<br /><em>your stay.</em></h2>
        </div>
        <div className={styles.intro}>
          <p className={styles.introCopy}>
            Budget, Premium and Luxury stays, with riverside rooms and deep jungle hideaways.
          </p>
          <div className={styles.packageDetails}>
            <div className={styles.priceRow}>
              <span className={styles.packageLabel}>Packages from</span>
              <strong className={styles.packagePrice}>{formatPrice(lowest)}</strong>
              <span className={styles.perPerson}>/ person</span>
            </div>
            <p className={styles.inclusionsLabel}>Included with your stay</p>
            <ul className={styles.inclusions}>
              <li><span aria-hidden="true">3</span> meals</li>
              <li><span aria-hidden="true">3</span> water activities</li>
              <li><span aria-hidden="true">+</span> indoor activities</li>
            </ul>
          </div>
        </div>
      </div>

      <ul className={styles.grid}>
        {stays.map((stay) => (
          <li key={stay.slug}>
            <Link className={styles.card} href={stay.href}>
              <div className={styles.media}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={stay.image} alt={stay.alt} loading="lazy" decoding="async" />
              </div>
              <div className={styles.shade} />
              <span className={styles.badge}>{stay.tag}</span>
              <div className={styles.text}>
                <h3>{stay.name}</h3>
                <p>{stay.description}</p>
                <p className={styles.price}>
                  {formatPrice(stay.minPrice)} – {formatPrice(stay.maxPrice)}
                  <span> / person</span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
