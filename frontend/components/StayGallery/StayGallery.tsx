"use client";

import { useState } from "react";
import type { GalleryCategory } from "../StayDetails/stayDetails";
import styles from "./StayGallery.module.css";

export default function StayGallery({ stayName, categories }: { stayName: string; categories: GalleryCategory[] }) {
  const [active, setActive] = useState(categories[0].id);
  const current = categories.find((category) => category.id === active) ?? categories[0];

  return (
    <section className={styles.gallery} id="gallery" aria-labelledby="gallery-title">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>GALLERY</p>
          <h2 id="gallery-title">Take a<br /><em>look around.</em></h2>
        </div>

        <div className={styles.tabs} role="tablist" aria-label="Photo categories">
          {categories.map((category) => (
            <button
              suppressHydrationWarning
              key={category.id}
              type="button"
              role="tab"
              id={`gallery-tab-${category.id}`}
              aria-selected={category.id === current.id}
              aria-controls="gallery-panel"
              className={category.id === current.id ? styles.tabActive : styles.tab}
              onClick={() => setActive(category.id)}
            >
              {category.label}
              <span>{category.images.length}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className={`${styles.grid} ${styles[`count${Math.min(current.images.length, 4)}`]}`}
        id="gallery-panel"
        role="tabpanel"
        aria-labelledby={`gallery-tab-${current.id}`}
        key={current.id}
      >
        {current.images.map((src, index) => (
          <figure key={src} className={styles.photo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${stayName}: ${current.label.toLowerCase()} photo ${index + 1}`} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </section>
  );
}
