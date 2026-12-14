"use client";

import { useEffect, useRef, type FormEvent } from "react";
import styles from "./Availability.module.css";
import { PhoneIcon, WhatsAppIcon } from "../ContactIcons/ContactIcons";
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
        {/* suppressHydrationWarning: form-filler browser extensions add attributes (e.g. fdprocessedid) to these fields */}
        <div className={styles.formFields}>
          <label className={styles.visuallyHidden} htmlFor="guest-name">Your name</label>
          <input suppressHydrationWarning id="guest-name" name="name" placeholder="Enter your name" autoComplete="name" required />

          <label className={styles.visuallyHidden} htmlFor="guest-city">Your city</label>
          <input suppressHydrationWarning id="guest-city" name="city" placeholder="Enter your city" autoComplete="address-level2" required />

          <label htmlFor="check-in">Check In Date</label>
          <input suppressHydrationWarning id="check-in" name="checkIn" type="date" required ref={checkInRef} onChange={keepCheckOutAfterCheckIn} />

          <label htmlFor="check-out">Check Out Date</label>
          <input suppressHydrationWarning id="check-out" name="checkOut" type="date" required ref={checkOutRef} onChange={keepCheckOutAfterCheckIn} />

          <label htmlFor="adults">Number of Adults</label>
          <input suppressHydrationWarning id="adults" name="adults" type="number" min="1" placeholder="Enter number of adults" required />

          <label htmlFor="kids">Number of Kids (Below 11Y)</label>
          <input suppressHydrationWarning id="kids" name="kids" type="number" min="0" placeholder="Enter number of kids" />

          <button suppressHydrationWarning type="submit" className={`${styles.inquiryButton} ${styles.whatsappButton}`}>
            <WhatsAppIcon className={styles.icon} />
            Send enquiry on WhatsApp
          </button>
          <p className={styles.hint}>Opens WhatsApp with your details filled in. Just press send.</p>

          <div className={styles.divider} aria-hidden="true"><span>or</span></div>

          <a className={styles.callButton} href={`tel:${contact.phone}`}>
            <PhoneIcon className={styles.icon} />
            Call us <span>{contact.phoneDisplay}</span>
          </a>
        </div>
      </form>
    </section>
  );
}
