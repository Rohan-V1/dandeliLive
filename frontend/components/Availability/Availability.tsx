"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./Availability.module.css";
import { PhoneIcon, WhatsAppIcon } from "../ContactIcons/ContactIcons";
import { contact } from "./contact";

// Budget options shown in the form (per head)
const budgets = ["₹1,500 – ₹2,500", "₹2,500 – ₹4,000", "₹4,000 – ₹7,000"];

// Most rooms a guest can ask for in one enquiry
const MAX_ROOMS = 10;

const formatDate = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// The form sends the enquiry to the client on WhatsApp (no backend needed),
// with a call button underneath. Numbers live in ./contact.ts.
export default function Availability() {
  const checkInRef = useRef<HTMLInputElement>(null);
  const checkOutRef = useRef<HTMLInputElement>(null);
  const [rooms, setRooms] = useState(""); // number of rooms as typed; one "guests" box is shown per room
  const roomCount = Math.min(Math.max(Number.parseInt(rooms, 10) || 0, 0), MAX_ROOMS);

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
      `Rooms: ${roomCount}`,
      ...Array.from({ length: roomCount }, (_, i) => `  Room ${i + 1}: ${field(`room-${i + 1}`)} guests`),
      `Budget: ${field("budget")} per head`,
    ].join("\n");

    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className={styles.availability} id="availability" aria-labelledby="availability-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>MAKE IT YOURS</p>
          <h2>Stay close<br /><em>to the wild.</em></h2>
          <p className={styles.lead}>Tell us when you’d like to visit and who’s coming along. We’ll get back to you with availability and rates.</p>

          <div className={styles.talk}>
            <p className={styles.talkTitle}>PREFER TO TALK?</p>
            <a className={styles.talkLink} href={`tel:${contact.phone}`}>
              <span className={styles.talkIcon}><PhoneIcon className={styles.icon} /></span>
              <span><strong>Call us</strong>{contact.phoneDisplay}</span>
            </a>
            <a className={styles.talkLink} href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
              <span className={`${styles.talkIcon} ${styles.talkIconWhatsapp}`}><WhatsAppIcon className={styles.icon} /></span>
              <span><strong>WhatsApp</strong>Chat with us directly</span>
            </a>
          </div>
        </div>

        <form className={styles.card} onSubmit={sendOnWhatsApp}>
          <h3 id="availability-title">Check stay availability</h3>
          <p className={styles.cardNote}>Fill this in and we’ll continue on WhatsApp.</p>

          {/* suppressHydrationWarning: form-filler browser extensions add attributes (e.g. fdprocessedid) to these fields */}
          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor="guest-name">Your name</label>
              <input suppressHydrationWarning id="guest-name" name="name" placeholder="Full name" autoComplete="name" required />
            </div>
            <div className={styles.field}>
              <label htmlFor="guest-city">City</label>
              <input suppressHydrationWarning id="guest-city" name="city" placeholder="Your city" autoComplete="address-level2" required />
            </div>
            <div className={styles.field}>
              <label htmlFor="check-in">Check in</label>
              <input suppressHydrationWarning id="check-in" name="checkIn" type="date" required ref={checkInRef} onChange={keepCheckOutAfterCheckIn} />
            </div>
            <div className={styles.field}>
              <label htmlFor="check-out">Check out</label>
              <input suppressHydrationWarning id="check-out" name="checkOut" type="date" required ref={checkOutRef} onChange={keepCheckOutAfterCheckIn} />
            </div>
            <div className={styles.field}>
              <label htmlFor="adults">Adults</label>
              <input suppressHydrationWarning id="adults" name="adults" type="number" min="1" placeholder="0" required />
            </div>
            <div className={styles.field}>
              <label htmlFor="kids">Kids <span>(below 11)</span></label>
              <input suppressHydrationWarning id="kids" name="kids" type="number" min="0" placeholder="0" />
            </div>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="rooms">Number of rooms</label>
              <input
                suppressHydrationWarning
                id="rooms"
                name="rooms"
                type="number"
                min="1"
                max={MAX_ROOMS}
                placeholder="0"
                required
                value={rooms}
                onChange={(event) => setRooms(event.target.value)}
              />
            </div>

            {roomCount > 0 && (
              <fieldset className={styles.roomGuests}>
                <legend>How many guests in each room?</legend>
                <div className={styles.roomGrid}>
                  {Array.from({ length: roomCount }, (_, i) => (
                    <div key={i} className={styles.field}>
                      <label htmlFor={`room-${i + 1}`}>Room {i + 1}</label>
                      <input suppressHydrationWarning id={`room-${i + 1}`} name={`room-${i + 1}`} type="number" min="1" placeholder="Guests" required />
                    </div>
                  ))}
                </div>
              </fieldset>
            )}

            <p className={styles.priceNote}>
              <strong>Good to know:</strong> prices are based on the number of rooms you book, so more rooms will cost more.
            </p>

            <fieldset className={styles.budget}>
              <legend>What budget are you looking for?</legend>
              <div className={styles.budgetOptions}>
                {budgets.map((budget, index) => (
                  <label key={budget} className={styles.budgetOption}>
                    <input suppressHydrationWarning type="radio" name="budget" value={budget} required={index === 0} />
                    <span>{budget}<small>per head</small></span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <button suppressHydrationWarning type="submit" className={styles.submit}>
            <WhatsAppIcon className={styles.icon} />
            Send enquiry on WhatsApp
          </button>
          <p className={styles.hint}>Opens WhatsApp with your details filled in. Just press send.</p>
        </form>
      </div>
    </section>
  );
}
