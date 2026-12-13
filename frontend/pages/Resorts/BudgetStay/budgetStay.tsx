import Navbar from "../../../components/Navbar/Navbar";
import ResortHero from "../../../components/ResortHero/ResortHero";
import { getStay } from "../../../components/Stays/stayData";
import styles from "./budgetStay.module.css";

export default function BudgetStay() {
  return (
    <>
      <Navbar homeHref="/" />
      <main className={styles.page}>
        <ResortHero stay={getStay("budget")} />
      </main>
    </>
  );
}
