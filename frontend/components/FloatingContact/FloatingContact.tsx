"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { contact } from "../Availability/contact";
import { PhoneIcon, WhatsAppIcon } from "../ContactIcons/ContactIcons";
import styles from "./FloatingContact.module.css";

const greeting = "Hi Dandeli Live, I'd like to know more about your stays.";

// How far past the top of the screen the end of the hero must scroll before the buttons show (navbar height).
const SHOW_AFTER = 80;

// Floating call + WhatsApp buttons, stacked in the bottom-right corner of every page.
// They stay hidden until the hero (marked by #hero-end) has been scrolled through;
// pages without a hero show them straight away.
export default function FloatingContact() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // look the marker up each time: the layout stays mounted while pages change underneath it
    const update = () => {
      const heroEnd = document.getElementById("hero-end");
      setVisible(!heroEnd || heroEnd.getBoundingClientRect().top <= SHOW_AFTER);
    };

    const frame = requestAnimationFrame(update); // first check once the page has rendered
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <div className={`${styles.stack} ${visible ? styles.visible : ""}`} inert={!visible}>
      <a className={styles.button} href={`tel:${contact.phone}`} aria-label={`Call us on ${contact.phoneDisplay}`}>
        <span className={styles.label} aria-hidden="true">Call us</span>
        <span className={`${styles.circle} ${styles.call}`} aria-hidden="true"><PhoneIcon className={styles.icon} /></span>
      </a>
      <a
        className={styles.button}
        href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(greeting)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
      >
        <span className={styles.label} aria-hidden="true">Chat with us</span>
        <span className={`${styles.circle} ${styles.whatsapp}`} aria-hidden="true"><WhatsAppIcon className={styles.icon} /></span>
      </a>
    </div>
  );
}
