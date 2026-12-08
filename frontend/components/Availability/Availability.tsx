import styles from "./Availability.module.css";

export default function Availability() {
  return (
    <section className={styles.availability} id="availability" aria-labelledby="availability-title">
      <div className={styles.intro}>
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
  );
}
