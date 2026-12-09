"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ExperienceCarousel.module.css";

type Experience = {
  title: string;
  description: string;
  badge?: string;
  image?: string; // path under /public; photo sources are listed in public/assets/experiences/CREDITS.md
};

const experiences: Experience[] = [
  { title: "White Water River Rafting", description: "Experience thrilling rapids on the Kali River with trained guides.", badge: "Most popular", image: "/assets/experiences/rafting.jpg" },
  { title: "Kayaking", description: "Paddle through the calm stretches of the beautiful Kali River.", image: "/assets/experiences/kayaking.jpg" },
  { title: "Jungle Safari", description: "Explore the forests of Dandeli Wildlife Sanctuary and spot wildlife.", image: "/assets/experiences/jungle-safari.jpg" },
  { title: "Coracle Boat Ride", description: "Enjoy a traditional round-boat ride on the river.", image: "/assets/experiences/coracle.jpg" },
  { title: "Ziplining", description: "Fly across scenic river and forest surroundings.", image: "/assets/experiences/ziplining.jpg" },
  { title: "River Boating", description: "Enjoy a relaxing boat ride surrounded by greenery.", image: "/assets/experiences/river-boating.jpg" },
  { title: "Water Zorbing", description: "Walk, roll and bounce inside a giant inflatable ball on water.", image: "/assets/experiences/water-zorbing.jpg" },
  { title: "Jungle Trekking", description: "Explore forest trails and beautiful natural landscapes.", image: "/assets/experiences/jungle-trekking.jpg" },
  { title: "Natural Jacuzzi Bath", description: "Experience refreshing natural water pools and currents.", image: "/assets/experiences/natural-jacuzzi.jpg" },
  { title: "Bird Watching", description: "Discover hornbills and other beautiful bird species.", image: "/assets/experiences/bird-watching.jpg" },
  { title: "Rappelling", description: "Descend rocky surfaces using ropes and safety equipment.", image: "/assets/experiences/rappelling.jpg" },
  { title: "Camping & Bonfire", description: "Enjoy outdoor stays, music and bonfire evenings.", image: "/assets/experiences/camping-bonfire.jpg" },
];

const AUTOPLAY_MS = 2500;
// The list is rendered twice so the carousel can loop endlessly: once it has
// slid into the second copy, it jumps back by one full copy without a visible change.
const loopedExperiences = [...experiences, ...experiences];

export default function ExperienceCarousel() {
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
    if (current >= experiences.length) {
      current -= experiences.length;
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
    <section className={styles.carousel} id="experiences" aria-labelledby="experiences-title">
      <div className={styles.header}>
        <p className={styles.eyebrow}>THINGS TO DO IN DANDELI</p>
        <h2 id="experiences-title">Choose your<br /><em>adventure.</em></h2>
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
        aria-label="Dandeli experiences"
      >
        {loopedExperiences.map((experience, index) => (
          <li
            className={styles.slide}
            key={`${experience.title}-${index}`}
            aria-hidden={index >= experiences.length || undefined}
          >
            <article className={styles.card}>
              <div
                className={styles.image}
                style={experience.image ? { backgroundImage: `url(${experience.image})` } : undefined}
                aria-hidden="true"
              />
              <div className={styles.shade} aria-hidden="true" />

              {experience.badge && <span className={styles.badge}>{experience.badge}</span>}

              <div className={styles.text}>
                <h3>{experience.title}</h3>
                <p>{experience.description}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
