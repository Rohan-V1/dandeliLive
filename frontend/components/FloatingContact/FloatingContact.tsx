import { contact } from "../Availability/contact";
import { PhoneIcon, WhatsAppIcon } from "../ContactIcons/ContactIcons";
import styles from "./FloatingContact.module.css";

const greeting = "Hi Dandeli Live, I'd like to know more about your stays.";

// Floating call + WhatsApp buttons, stacked in the bottom-right corner of every page.
export default function FloatingContact() {
  return (
    <div className={styles.stack}>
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
