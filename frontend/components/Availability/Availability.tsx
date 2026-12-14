"use client";

import { useEffect, useRef, type FormEvent } from "react";
import styles from "./Availability.module.css";
import { contact } from "./contact";

const formatDate = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// The form sends the enquiry to the client on WhatsApp (no backend needed),
// with a call button underneath. Numbers live in ./contact.ts.
export default function Availability() {
  const checkInRef = useRef<HTMLInputElement>(null);
  const checkOutRef = useRef<HTMLInputElement>(null);

  // Don't allow dates in the past (set after load so server and browser markup match).
  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    checkInRef.current?.setAttribute("min", today);
    checkOutRef.current?.setAttribute("min", today);
  }, []);

  const keepCheckOutAfterCheckIn = () => {
    const checkIn = checkInRef.current?.value;
    const checkOut = checkOutRef.current;
    if (!checkOut) return;
    if (checkIn) checkOut.min = checkIn;
    checkOut.setCustomValidity(checkIn && checkOut.value && checkOut.value <= checkIn ? "Check-out must be after check-in." : "");
  };

  const sendOnWhatsApp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const kids = field("kids") || "0";

    const message = [
      "Hi Dandeli Live, I'd like to check stay availability.",
      "",
      `Name: ${field("name")}`,
      `City: ${field("city")}`,
      `Check-in: ${formatDate(field("checkIn"))}`,
      `Check-out: ${formatDate(field("checkOut"))}`,
      `Adults: ${field("adults")}`,
      `Kids (below 11): ${kids}`,
    ].join("\n");

    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className={styles.availability} id="availability" aria-labelledby="availability-title">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>MAKE IT YOURS</p>
        <h2>Stay close<br />to the wild.</h2>
        <p>Tell us when you’d like to visit and who’s coming along.</p>
      </div>

      <form className={styles.bookingCard} onSubmit={sendOnWhatsApp}>
        <h2 id="availability-title">Check Stay Availability</h2>
        <div className={styles.formFields}>
          <label className={styles.visuallyHidden} htmlFor="guest-name">Your name</label>
          <input id="guest-name" name="name" placeholder="Enter your name" autoComplete="name" required />

          <label className={styles.visuallyHidden} htmlFor="guest-city">Your city</label>
          <input id="guest-city" name="city" placeholder="Enter your city" autoComplete="address-level2" required />

          <label htmlFor="check-in">Check In Date</label>
          <input id="check-in" name="checkIn" type="date" required ref={checkInRef} onChange={keepCheckOutAfterCheckIn} />

          <label htmlFor="check-out">Check Out Date</label>
          <input id="check-out" name="checkOut" type="date" required ref={checkOutRef} onChange={keepCheckOutAfterCheckIn} />

          <label htmlFor="adults">Number of Adults</label>
          <input id="adults" name="adults" type="number" min="1" placeholder="Enter number of adults" required />

          <label htmlFor="kids">Number of Kids (Below 11Y)</label>
          <input id="kids" name="kids" type="number" min="0" placeholder="Enter number of kids" />

          <button type="submit" className={`${styles.inquiryButton} ${styles.whatsappButton}`}>
            <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm0 1.8a7.2 7.2 0 1 1-3.7 13.4l-.3-.2-2.6.7.7-2.5-.2-.3A7.2 7.2 0 0 1 12 4.8Zm-3 3.6c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.2 5 4.3 2.5.9 3 .7 3.5.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.1-1.4l-.5-.3-1.7-.8c-.3-.1-.5-.1-.7.1l-.8 1c-.1.2-.3.2-.6.1a6 6 0 0 1-3-2.6c-.2-.4.2-.4.6-1.2.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4H9Z" />
            </svg>
            Send enquiry on WhatsApp
          </button>
          <p className={styles.hint}>Opens WhatsApp with your details filled in. Just press send.</p>

          <div className={styles.divider} aria-hidden="true"><span>or</span></div>

          <a className={styles.callButton} href={`tel:${contact.phone}`}>
            <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
            </svg>
            Call us <span>{contact.phoneDisplay}</span>
          </a>
        </div>
      </form>
    </section>
  );
}
