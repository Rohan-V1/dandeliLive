"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ExperienceCarousel.module.css";

type Experience = {
  title: string;
  description: string;
  badge?: string;
  image?: string; // leave empty for now; set a path like "/assets/experiences/rafting.jpg" later
};

const experiences: Experience[] = [
  { title: "White Water River Rafting", description: "Experience thrilling rapids on the Kali River with trained guides.", badge: "Most popular" },
  { title: "Kayaking", description: "Paddle through the calm stretches of the beautiful Kali River." },
  { title: "Jungle Safari", description: "Explore the forests of Dandeli Wildlife Sanctuary and spot wildlife." },
  { title: "Coracle Boat Ride", description: "Enjoy a traditional round-boat ride on the river." },
  { title: "Ziplining", description: "Fly across scenic river and forest surroundings." },
  { title: "River Boating", description: "Enjoy a relaxing boat ride surrounded by greenery." },
  { title: "Water Zorbing", description: "Walk, roll and bounce inside a giant inflatable ball on water." },
  { title: "Jungle Trekking", description: "Explore forest trails and beautiful natural landscapes." },
  { title: "Natural Jacuzzi Bath", description: "Experience refreshing natural water pools and currents." },
  { title: "Bird Watching", description: "Discover hornbills and other beautiful bird species." },
  { title: "Rappelling", description: "Descend rocky surfaces using ropes and safety equipment." },
  { title: "Camping & Bonfire", description: "Enjoy outdoor stays, music and bonfire evenings." },
];

const AUTOPLAY_MS = 3500;
const pad = (n: number) => String(n).padStart(2, "0");

export default function ExperienceCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);

  // Distance between the left edges of two neighbouring cards.
  const step = () => {
    const track = trackRef.current;
    const cards = track?.children;
    if (!track || !cards || cards.length < 2) return 0;
    return (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
  };

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    const first = track.children[0] as HTMLElement | undefined;
    if (!card || !first) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const go = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const atStart = track.scrollLeft <= 4;
    const current = Math.round(track.scrollLeft / (step() || 1));

    if (direction === 1 && atEnd) scrollToIndex(0);
    else if (direction === -1 && atStart) scrollToIndex(experiences.length - 1);
    else scrollToIndex(Math.min(experiences.length - 1, Math.max(0, current + direction)));
  }, [scrollToIndex]);

  // Auto slide, paused while hovered/focused, when the user presses pause,
  // or when the visitor has asked for reduced motion.
  useEffect(() => {
    if (!playing || hovered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [playing, hovered, go]);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setActive(Math.min(experiences.length - 1, Math.round(track.scrollLeft / (step() || 1))));
  };

  return (
    <section className={styles.carousel} id="experiences" aria-labelledby="experiences-title">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>THINGS TO DO IN DANDELI</p>
          <h2 id="experiences-title">Choose your<br /><em>adventure.</em></h2>
        </div>

        <div className={styles.controls}>
          <span className={styles.counter} aria-hidden="true">
            {pad(active + 1)} <span>/ {pad(experiences.length)}</span>
          </span>
          <button type="button" className={styles.control} onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
            {playing ? "❚❚" : "▶"}
          </button>
          <button type="button" className={styles.control} onClick={() => go(-1)} aria-label="Previous experience">←</button>
          <button type="button" className={styles.control} onClick={() => go(1)} aria-label="Next experience">→</button>
        </div>
      </div>

      <ul
        className={styles.track}
        ref={trackRef}
        onScroll={onScroll}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onTouchStart={() => setHovered(true)}
        onTouchEnd={() => setHovered(false)}
        aria-label="Dandeli experiences"
      >
        {experiences.map((experience, index) => (
          <li
            className={styles.slide}
            key={experience.title}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${experiences.length}: ${experience.title}`}
          >
            <article className={styles.card}>
              <div
                className={styles.image}
                style={experience.image ? { backgroundImage: `url(${experience.image})` } : undefined}
                aria-hidden="true"
              />
              <div className={styles.shade} aria-hidden="true" />

              <span className={styles.number}>{pad(index + 1)}</span>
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
