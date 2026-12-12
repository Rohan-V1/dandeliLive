import styles from "./Inclusions.module.css";

const inclusions = [
  { title: "Breakfast, Lunch & Dinner", text: "All three meals are part of your package." },
  { title: "23-Hour Stay", text: "Check in at 11 AM and check out the next morning." },
  { title: "Swimming Pool", text: "Cool off and relax between activities." },
  { title: "Rain Dance", text: "High-energy fun for the whole group." },
  { title: "Campfire", text: "An evening by the fire, weather permitting." },
  { title: "Indoor Activities", text: "Games and entertainment for every age." },
  { title: "3 Water Activities", text: "Boating, kayaking and zorbing." },
  { title: "Same for Every Category", text: "Choose your room type; the experience stays the same." },
];

export default function Inclusions() {
  return (
    <section className={styles.inclusions} id="inclusions" aria-labelledby="inclusions-title">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            WHAT&apos;S INCLUDED
            <span className={styles.eyebrowLine} aria-hidden="true" />
          </p>
          <h2 id="inclusions-title">Everything in<br /><em>one package.</em></h2>
          <p className={styles.intro}>The same inclusions come with every category, so there are no surprises.</p>
        </div>

        <ul className={styles.grid}>
          {inclusions.map((item, index) => (
            <li key={item.title} className={styles.card}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>

        <p className={styles.note}>Campfire and outdoor activities depend on weather conditions.</p>
      </div>
    </section>
  );
}
