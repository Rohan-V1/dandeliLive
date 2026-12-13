"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./Discover.module.css";

export default function Discover() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      return;
    }

    const layers = [
      [`.${styles.welcome}`, 0.75],
      [`.${styles.eyebrow}`, 0.5],
      ["h2", 0.3],
      [`.${styles.description}`, 0.18],
      [`.${styles.planButton}`, 0.1],
    ] as const;
    const parallaxLayers = layers.flatMap(([selector, depth]) => {
      const element = section.querySelector<HTMLElement>(selector);
      return element ? [{ element, depth }] : [];
    });
    const revealItems = parallaxLayers.map(({ element }) => element);
    revealItems.forEach((element) => element.classList.add(styles.revealItem));
    let revealTimers: ReturnType<typeof setTimeout>[] = [];

    let frame = 0;
    let currentMovement = 0;
    let targetMovement = 0;
    const animateParallax = () => {
      currentMovement += (targetMovement - currentMovement) * 0.16;
      if (Math.abs(targetMovement - currentMovement) < 0.12) {
        currentMovement = targetMovement;
      }

      parallaxLayers.forEach(({ element, depth }) => {
        element.style.setProperty("--parallax-y", `${currentMovement * depth}px`);
      });

      if (currentMovement !== targetMovement) {
        frame = requestAnimationFrame(animateParallax);
      } else {
        frame = 0;
      }
    };

    const updateParallax = () => {
      const bounds = section.getBoundingClientRect();
      const distanceFromCenter = (bounds.top + bounds.height / 2 - window.innerHeight / 2) / window.innerHeight;
      targetMovement = Math.max(-1, Math.min(1, distanceFromCenter)) * -24;
      if (!frame) frame = requestAnimationFrame(animateParallax);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        revealTimers.forEach(clearTimeout);
        revealTimers = [];

        if (!entry.isIntersecting) {
          revealItems.forEach((element) => element.classList.remove(styles.revealItemVisible));
          return;
        }

        revealItems.forEach((element, index) => {
          const timer = setTimeout(() => {
            element.classList.add(styles.revealItemVisible);
          }, index * 240);
          revealTimers.push(timer);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -18% 0px" },
    );

    observer.observe(section);
    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    return () => {
      observer.disconnect();
      revealTimers.forEach(clearTimeout);
      revealItems.forEach((element) => {
        element.classList.remove(styles.revealItem, styles.revealItemVisible);
      });
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.discover} id="discover" aria-labelledby="discover-title">
      <p className={styles.welcome}>
        <span className={styles.welcomeLine} aria-hidden="true" />
        <span>Welcome to Dandeli Live</span>
        <span className={styles.welcomeLine} aria-hidden="true" />
      </p>
      <p className={styles.eyebrow}>THE WILD SIDE OF KARNATAKA</p>
      <h2 id="discover-title">Find your way<br /><em>into the wild.</em></h2>
      <p className={styles.description}>
        Escape the ordinary and dive into the untamed beauty of Dandeli. From thrilling river rafting and lush jungle trails to hidden waterfalls and serene riverside resorts, discover a destination where nature sets the vibe and every moment becomes an adventure. Find the perfect stay, explore breathtaking places, and experience Dandeli like never before.
      </p>
      <Link className={styles.planButton} href="#availability" aria-label="Scroll to check stay availability">
        <span>PLAN YOUR STAY</span>
        <span className={styles.arrow} aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
