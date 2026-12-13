import Navbar from "../../../components/Navbar/Navbar";
import ResortHero from "../../../components/ResortHero/ResortHero";
import { getStay } from "../../../components/Stays/stayData";
import styles from "./premiumStay.module.css";

export default function PremiumStay() {
  return (
    <>
      <Navbar homeHref="/" />
      <main className={styles.page}>
        <ResortHero stay={getStay("premium")} />
      </main>
    </>
  );
}
