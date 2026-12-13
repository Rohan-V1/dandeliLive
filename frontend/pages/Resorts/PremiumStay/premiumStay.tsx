import ResortHero from "../../../components/ResortHero/ResortHero";
import { getStay } from "../../../components/Stays/stayData";
import styles from "./premiumStay.module.css";

export default function PremiumStay() {
  return (
    <main className={styles.page}>
      <ResortHero stay={getStay("premium")} />
    </main>
  );
}
