import { stayDetails } from "../StayDetails/stayDetails";
import { formatPrice, type Stay } from "../Stays/stayData";
import styles from "./StayAbout.module.css";

export default function StayAbout({ stay }: { stay: Stay }) {
  const { about } = stayDetails[stay.slug];
  const facts = [
    { label: "PRICE", value: `${formatPrice(stay.minPrice)} – ${formatPrice(stay.maxPrice)}`, note: "per person" },
    { label: "CHECK IN", value: "11 AM", note: "check out next morning" },
    { label: "MEALS", value: "All included", note: "breakfast, lunch & dinner" },
  ];

  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <p className={styles.eyebrow}>
        <span className={styles.line} aria-hidden="true" />
        ABOUT THE {stay.name.toUpperCase()}
        <span className={styles.line} aria-hidden="true" />
      </p>
      <h2 id="about-title">{about.heading[0]}<br /><em>{about.heading[1]}</em></h2>
      <p className={styles.text}>{about.text}</p>

      <ul className={styles.highlights}>
        {about.highlights.map((item) => <li key={item}>{item}</li>)}
      </ul>

      <dl className={styles.facts}>
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}<span>{fact.note}</span></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
