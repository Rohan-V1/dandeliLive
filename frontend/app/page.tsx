import Hero from "../components/Hero";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <Hero />

      <section className={styles.discover} aria-labelledby="discover-title">
        <p className={styles.eyebrow}>THE WILD SIDE OF KARNATAKA</p>
        <h2 id="discover-title">Find your way<br /><em>into the wild.</em></h2>
        <p className={styles.description}>
          Escape the ordinary and dive into the untamed beauty of Dandeli. From thrilling river rafting and lush jungle trails to hidden waterfalls and serene riverside resorts, discover a destination where nature sets the vibe and every moment becomes an adventure. Find the perfect stay, explore breathtaking places, and experience Dandeli like never before.
        </p>
        <a className={styles.downButton} href="#availability" aria-label="Scroll to check stay availability">
          <span>PLAN YOUR STAY</span>
          <span className={styles.arrow} aria-hidden="true">→</span>
        </a>
      </section>

      <section className={styles.availability} id="availability" aria-labelledby="availability-title">
        <div className={styles.availabilityIntro}>
          <p className={styles.eyebrow}>MAKE IT YOURS</p>
          <h2>Stay close<br />to the wild.</h2>
          <p>Tell us when you’d like to visit and who’s coming along.</p>
        </div>

        <form className={styles.bookingCard}>
          <h2 id="availability-title">Check Stay Availability</h2>
          <div className={styles.formFields}>
            <label className={styles.visuallyHidden} htmlFor="guest-name">Your name</label>
            <input id="guest-name" name="name" placeholder="Enter your name" autoComplete="name" required />

            <label className={styles.visuallyHidden} htmlFor="guest-city">Your city</label>
            <input id="guest-city" name="city" placeholder="Enter your city" autoComplete="address-level2" required />

            <label htmlFor="check-in">Check In Date</label>
            <input id="check-in" name="checkIn" type="date" required />

            <label htmlFor="check-out">Check Out Date</label>
            <input id="check-out" name="checkOut" type="date" required />

            <label htmlFor="adults">Number of Adults</label>
            <input id="adults" name="adults" type="number" min="1" placeholder="Enter number of adults" required />

            <label htmlFor="kids">Number of Kids (Below 11Y)</label>
            <input id="kids" name="kids" type="number" min="0" placeholder="Enter number of kids" />

            <button type="button" className={styles.inquiryButton}>Inquiry Now</button>
          </div>
        </form>
      </section>
    </main>
  );
}
