import ResortHero from "../../../components/ResortHero/ResortHero";
import { getStay } from "../../../components/Stays/stayData";
import styles from "./luxuryStay.module.css";

export default function LuxuryStay() {
  return (
    <main className={styles.page}>
      <ResortHero stay={getStay("luxury")} />
    </main>
  );
}
