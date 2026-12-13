import Navbar from "../../../components/Navbar/Navbar";
import ResortHero from "../../../components/ResortHero/ResortHero";
import { getStay } from "../../../components/Stays/stayData";
import styles from "./riversideStay.module.css";

export default function RiversideStay() {
  return (
    <>
      <Navbar homeHref="/" />
      <main className={styles.page}>
        <ResortHero stay={getStay("riverside")} />
      </main>
    </>
  );
}
