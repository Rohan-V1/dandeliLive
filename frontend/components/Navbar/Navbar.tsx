"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import SideMenu from "../SideMenu/SideMenu";
import styles from "./Navbar.module.css";

// On pages other than the homepage, pass homeHref="/" so the section links lead back to the homepage.
export default function Navbar({ homeHref = "" }: { homeHref?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 48);
    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <button
          suppressHydrationWarning
          className={styles.menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen(true)}
        >
          <span className={styles.menuLines} aria-hidden="true"><i /><i /></span>
          <span>MENU</span>
        </button>

        <Link className={styles.wordmark} href={`${homeHref}#hero`} aria-label="Dandeli Live home">
          <span className={styles.wordmarkName}>Dandeli <span>Live</span></span>
          <span className={styles.wordmarkPlace}>KARNATAKA · INDIA</span>
        </Link>

        <nav className={styles.links} aria-label="Main navigation">
          <Link href={`${homeHref}#discover`}>EXPERIENCES</Link>
          <Link className={styles.inquireLink} href={`${homeHref}#availability`}>PLAN YOUR STAY <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>

      <SideMenu open={menuOpen} onClose={closeMenu} homeHref={homeHref} />
    </>
  );
}
