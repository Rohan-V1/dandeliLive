import { food } from "../StayDetails/stayDetails";
import styles from "./StayFood.module.css";

export default function StayFood() {
  return (
    <section className={styles.food} id="food" aria-labelledby="food-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>FOOD &amp; DINING</p>
          <h2 id="food-title">Good food,<br /><em>every meal.</em></h2>
          {food.text.map((paragraph) => <p key={paragraph} className={styles.text}>{paragraph}</p>)}

          <ul className={styles.menus}>
            {food.menus.map((menu) => <li key={menu}>{menu}</li>)}
          </ul>
        </div>

        <div className={styles.photos}>
          {food.images.map((src, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={index === 0 ? "Buffet spread in the dining hall" : ""} loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
    </section>
  );
}
