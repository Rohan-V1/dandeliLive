"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./NearbyPlaces.module.css";
import { places } from "./places";

const AUTOPLAY_MS = 2500;
// The list is rendered twice so the carousel can loop endlessly: once it has
// slid into the second copy, it jumps back by one full copy without a visible change.
const loopedPlaces = [...places, ...places];

export default function NearbyPlaces() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [hovered, setHovered] = useState(false);

  // Distance between the left edges of two neighbouring cards.
  const step = () => {
    const track = trackRef.current;
    const cards = track?.children;
    if (!track || !cards || cards.length < 2) return 0;
    return (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
  };

  const next = useCallback(() => {
    const track = trackRef.current;
    const distance = step();
    if (!track || !distance) return;

    let current = Math.round(track.scrollLeft / distance);

    // Inside the second copy: jump back to the identical card in the first copy, instantly.
    if (current >= places.length) {
      current -= places.length;
      track.scrollTo({ left: current * distance, behavior: "instant" });
    }

    track.scrollTo({ left: (current + 1) * distance, behavior: "smooth" });
  }, []);

  // Auto slide, paused while hovered/focused/touched, or when the visitor asked for reduced motion.
  useEffect(() => {
    if (hovered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [hovered, next]);

  return (
    <section className={styles.carousel} id="nearby-places" aria-labelledby="nearby-places-title">
      <div className={styles.header}>
        <p className={styles.eyebrow}>NEARBY PLACES TO VISIT</p>
        <h2 id="nearby-places-title">Beyond<br /><em>Dandeli.</em></h2>
      </div>

      <ul
        className={styles.track}
        ref={trackRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onTouchStart={() => setHovered(true)}
        onTouchEnd={() => setHovered(false)}
        aria-label="Places to visit near Dandeli"
      >
        {loopedPlaces.map((place, index) => (
          <li
            className={styles.slide}
            key={`${place.title}-${index}`}
            aria-hidden={index >= places.length || undefined}
          >
            <article className={styles.card}>
              <div
                className={styles.image}
                style={place.image ? { backgroundImage: `url(${place.image})` } : undefined}
                aria-hidden="true"
              />
              <div className={styles.shade} aria-hidden="true" />

              {place.badge && <span className={styles.badge}>{place.badge}</span>}

              <div className={styles.text}>
                <h3>{place.title}</h3>
                <p>{place.description}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
