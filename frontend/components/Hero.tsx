"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";

const stories = [
  { first: "Where the river", second: "meets the wild" },
  { first: "Find your way", second: "into the forest" },
  { first: "A little closer", second: "to the wild" },
];

const classNames = (...names: string[]) => names.map((name) => styles[name]).join(" ");

function Wordmark() {
  return (
    <a className={classNames("wordmark")} href="#hero" aria-label="Dandeli Live home">
      <span className={classNames("wordmark__name")}>Dandeli <span>Live</span></span>
      <span className={classNames("wordmark__place")}>KARNATAKA · INDIA</span>
    </a>
  );
}

function AnimatedLine({ text, delay, secondLine = false }: { text: string; delay: number; secondLine?: boolean }) {
  const lineDelay = secondLine ? 1.45 : 0.35;

  return (
    <span className={classNames("hero-copy__line", ...(secondLine ? ["hero-copy__line--italic"] : []))}>
      {text.split(" ").map((word, index) => (
        <span
          className={classNames("hero-copy__word")}
          key={`${word}-${index}`}
          style={{ animationDelay: `${delay + lineDelay + index * 0.32}s` }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const videoCutRequested = useRef(false);

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 48);
    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  return (
    <div className={classNames("landing")}>
      <header className={classNames("site-header", ...(scrolled ? ["site-header--scrolled"] : []))}>
        <button className={classNames("menu-button")} type="button" aria-label="Menu">
          <span className={classNames("menu-button__lines")} aria-hidden="true"><i /><i /></span>
          <span>MENU</span>
        </button>

        <Wordmark />

        <nav className={classNames("header-links")} aria-label="Main navigation">
          <a href="#hero">EXPERIENCES</a>
          <a className={classNames("header-links__cta")} href="#hero">PLAN YOUR STAY <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className={classNames("hero")} id="hero" aria-label="Discover Dandeli">
        <div className={classNames("hero__stage")}>
          <video
            className={classNames("hero__video")}
            autoPlay
            muted
            playsInline
            preload="auto"
            poster="/assets/hero/dandeli-hero-poster.jpg"
            onEnded={() => setVideoEnded(true)}
            onLoadedMetadata={(event) => {
              event.currentTarget.playbackRate = 0.82;
            }}
            onTimeUpdate={(event) => {
              const video = event.currentTarget;
              if (!Number.isFinite(video.duration)) return;

              const cloudEnd = Math.max(0, video.duration - 0.5);
              const easingWindow = 2;
              const progress = Math.min(
                1,
                Math.max(0, (video.currentTime - (cloudEnd - easingWindow)) / easingWindow),
              );
              video.playbackRate = 0.82 - 0.68 * progress * progress;

              if (!videoCutRequested.current && video.currentTime >= cloudEnd - 0.12) {
                videoCutRequested.current = true;
                video.pause();
                setVideoEnded(true);
              }
            }}
            aria-hidden="true"
          >
            <source src="/assets/hero/dandeli-hero.mp4" type="video/mp4" />
          </video>
          <div className={classNames("hero__shade")} aria-hidden="true" />

          <h1 className={classNames("visually-hidden")}>Dandeli Live — where the river meets the wild</h1>
          <div className={classNames("hero-copy", ...(videoEnded ? ["hero-copy--ended"] : []))} aria-hidden="true">
            {stories.map((story, index) => (
              <p className={classNames("hero-copy__story", `hero-copy__story--${index + 1}`)} key={story.first}>
                <AnimatedLine text={story.first} delay={index * 4} />
                <AnimatedLine text={story.second} delay={index * 4} secondLine />
              </p>
            ))}
          </div>

          <div className={classNames("hero__bottom")}>
            <span className={classNames("hero__coordinates")}>15°15&apos; N&nbsp; 74°37&apos; E</span>
           
            <span className={classNames("hero__edition")}>THE WESTERN GHATS</span>
          </div>
        </div>
        <div className={classNames("hero__end")} id="hero-end" aria-hidden="true" />
      </section>
    </div>
  );
}
