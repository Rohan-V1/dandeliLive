import styles from "./Discover.module.css";

export default function Discover() {
  return (
    <section className={styles.discover} id="discover" aria-labelledby="discover-title">
      <p className={styles.welcome}>
        <span className={styles.welcomeLine} aria-hidden="true" />
        <span>Welcome to Dandeli Live</span>
        <span className={styles.welcomeLine} aria-hidden="true" />
      </p>
      <p className={styles.eyebrow}>THE WILD SIDE OF KARNATAKA</p>
      <h2 id="discover-title">Find your way<br /><em>into the wild.</em></h2>
      <p className={styles.description}>
        Escape the ordinary and dive into the untamed beauty of Dandeli. From thrilling river rafting and lush jungle trails to hidden waterfalls and serene riverside resorts, discover a destination where nature sets the vibe and every moment becomes an adventure. Find the perfect stay, explore breathtaking places, and experience Dandeli like never before.
      </p>
      <a className={styles.planButton} href="#availability" aria-label="Scroll to check stay availability">
        <span>PLAN YOUR STAY</span>
        <span className={styles.arrow} aria-hidden="true">→</span>
      </a>
    </section>
  );
}