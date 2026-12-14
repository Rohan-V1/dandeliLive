import Link from "next/link";
import { formatPrice, type Stay } from "../Stays/stayData";
import styles from "./ResortHero.module.css";

// Background photo (resort on the right, open space on the left) and a short tagline per stay.
export const resortHeroes: Record<string, { image: string; tagline: [string, string] }> = {
  budget: {
    image: "/assets/stays/hero/budget.jpg",
    tagline: ["Simple, cosy rooms in the forest.", "Everything you need, nothing you don’t."],
  },
  premium: {
    image: "/assets/stays/hero/premium.jpg",
    tagline: ["Stone cottages under the trees,", "with a little more room to unwind."],
  },
  luxury: {
    image: "/assets/stays/hero/luxury.jpg",
    tagline: ["Our finest villas and service,", "with the Western Ghats outside your window."],
  },
  riverside: {
    image: "/assets/stays/hero/riverside.jpg",
    tagline: ["Wake up by the river or deep in the jungle.", "Dandeli at its wildest."],
  },
};

export default function ResortHero({ stay }: { stay: Stay }) {
  const hero = resortHeroes[stay.slug];

  return (
    <section className={styles.hero} aria-labelledby={`${stay.slug}-hero-title`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.image} src={hero.image} alt="" fetchPriority="high" />
      <div className={styles.shade} aria-hidden="true" />

      <div className={styles.copy}>
        <Link className={styles.back} href="/#stays">
          <span aria-hidden="true">←</span> ALL STAYS
        </Link>
        <p className={styles.eyebrow}>{stay.tag} · DANDELI LIVE</p>
        <h1 id={`${stay.slug}-hero-title`}>{stay.name}</h1>
        <p className={styles.tagline}>
          {hero.tagline[0]}
          <br />
          <em>{hero.tagline[1]}</em>
        </p>
        <p className={styles.price}>
          {formatPrice(stay.minPrice)} – {formatPrice(stay.maxPrice)} <span>per person</span>
        </p>
      </div>

      <div className={styles.bottom} aria-hidden="true">
        <span>15°15&apos; N&nbsp; 74°37&apos; E</span>
        <span>THE WESTERN GHATS</span>
      </div>

      {/* marks the end of the hero; the floating contact buttons appear once this scrolls past */}
      <div className={styles.end} id="hero-end" aria-hidden="true" />
    </section>
  );
}
