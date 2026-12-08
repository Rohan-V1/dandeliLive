"use client";

import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 48);
    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <button className={styles.menuButton} type="button" aria-label="Menu">
        <span className={styles.menuLines} aria-hidden="true"><i /><i /></span>
        <span>MENU</span>
      </button>

      <a className={styles.wordmark} href="#hero" aria-label="Dandeli Live home">
        <span className={styles.wordmarkName}>Dandeli <span>Live</span></span>
        <span className={styles.wordmarkPlace}>KARNATAKA · INDIA</span>
      </a>

      <nav className={styles.links} aria-label="Main navigation">
        <a href="#discover">EXPERIENCES</a>
        <a className={styles.inquireLink} href="#availability">PLAN YOUR STAY <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}
