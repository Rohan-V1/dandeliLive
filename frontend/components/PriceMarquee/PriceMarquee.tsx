import { formatPrice, stays } from "../Stays/stayData";
import styles from "./PriceMarquee.module.css";

const lowest = formatPrice(Math.min(...stays.map((stay) => stay.minPrice)));
const REPEATS = 6; // copies of the message in each half of the moving strip

function Message() {
  return (
    <>
      {Array.from({ length: REPEATS }, (_, i) => (
        <span key={i} className={styles.item}>
          <span className={styles.plan}>Plan your vacation</span>
          <span className={styles.dot} aria-hidden="true">✦</span>
          <span className={styles.price}>Starting from {lowest}</span>
          <span className={styles.dot} aria-hidden="true">✦</span>
        </span>
      ))}
    </>
  );
}

// Thin scrolling strip above "Choose your stay". Pure CSS; screen readers get the message once.
export default function PriceMarquee() {
  return (
    <div className={styles.strip} role="note">
      <p className={styles.visuallyHidden}>Plan your vacation. Starting from {lowest}.</p>
      <div className={styles.track} aria-hidden="true">
        <div className={styles.group}><Message /></div>
        <div className={styles.group}><Message /></div>
      </div>
    </div>
  );
}
