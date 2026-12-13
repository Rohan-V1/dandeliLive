import Link from "next/link";
import { places } from "../NearbyPlaces/places";
import styles from "./Footer.module.css";

// "CC BY-SA 4.0" -> https://creativecommons.org/licenses/by-sa/4.0/
const licenseUrl = (license: string) => {
  const [, kind, version] = license.match(/^CC (BY(?:-SA)?) ([\d.]+)$/) ?? [];
  return kind ? `https://creativecommons.org/licenses/${kind.toLowerCase()}/${version}/` : undefined;
};

const credited = places.filter((place) => place.credit);

// On pages other than the homepage, pass homeHref="/" so the links lead back to the homepage sections.
export default function Footer({ homeHref = "" }: { homeHref?: string }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <Link className={styles.wordmark} href={`${homeHref}#hero`} aria-label={homeHref ? "Dandeli Live home" : "Back to top"}>
          <span className={styles.wordmarkName}>Dandeli <span>Live</span></span>
          <span className={styles.wordmarkPlace}>KARNATAKA · INDIA</span>
        </Link>

        <nav className={styles.links} aria-label="Footer navigation">
          <Link href={`${homeHref}#experiences`}>EXPERIENCES</Link>
          <Link href={`${homeHref}#nearby-places`}>NEARBY PLACES</Link>
          <Link href={`${homeHref}#availability`}>PLAN YOUR STAY</Link>
        </nav>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>© Dandeli Live · Into the wild of the Western Ghats</p>

        <details className={styles.credits}>
          <summary>Photo credits</summary>
          <ul>
            {credited.map(({ title, credit }) => {
              const href = licenseUrl(credit!.license);
              return (
                <li key={title}>
                  <span className={styles.place}>{title}</span>
                  {" — photo by "}
                  <a href={credit!.source} target="_blank" rel="noopener noreferrer">{credit!.author}</a>
                  {", "}
                  {href ? <a href={href} target="_blank" rel="noopener noreferrer">{credit!.license}</a> : credit!.license}
                </li>
              );
            })}
          </ul>
          <p className={styles.note}>
            Some photos are cropped or colour-adjusted. Activity photos are in the public domain (CC0 / Public Domain Mark).
          </p>
        </details>
      </div>
    </footer>
  );
}
