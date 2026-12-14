"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { stays } from "../Stays/stayData";
import styles from "./SideMenu.module.css";

// Homepage sections, in page order (ids match the section ids on the homepage).
const sections = [
  { id: "hero", label: "Home" },
  { id: "stays", label: "Choose your stay" },
  { id: "availability", label: "Plan your stay" },
];

type Props = {
  open: boolean;
  onClose: () => void;
  /** "" on the homepage, "/" on other pages so section links lead back home. */
  homeHref?: string;
};

export default function SideMenu({ open, onClose, homeHref = "" }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // While open: focus the close button, close on Escape, stop the page behind from scrolling.
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, onClose]);

  return (
    <div className={`${styles.root} ${open ? styles.open : ""}`} inert={!open}>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />

      <aside
        className={styles.panel}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className={styles.top}>
          <button suppressHydrationWarning ref={closeRef} className={styles.close} type="button" onClick={onClose}>
            <span className={styles.closeIcon} aria-hidden="true"><i /><i /></span>
            CLOSE
          </button>
          <span className={styles.wordmark}>Dandeli <em>Live</em></span>
        </div>

        <nav className={styles.nav} aria-label="Site menu">
          <p className={styles.heading}>EXPLORE</p>
          <ul className={styles.sections}>
            {sections.map((section) => (
              <li key={section.id}>
                <Link href={`${homeHref}#${section.id}`} onClick={onClose}>
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className={styles.heading}>OUR STAYS</p>
          <ul className={styles.stays}>
            {stays.map((stay) => (
              <li key={stay.slug}>
                <Link href={stay.href} onClick={onClose}>
                  <span className={styles.stayName}>{stay.name}</span>
                  <span className={styles.arrow} aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
}
