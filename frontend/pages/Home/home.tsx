import Availability from "../../components/Availability/Availability";
import Discover from "../../components/Discover/Discover";
import Hero from "../../components/Hero/Hero";
import Navbar from "../../components/Navbar/Navbar";
import Activities from "../../components/Activities/ExperienceCarousel";
import styles from "./home.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      <Navbar />
      <main>
        <Hero />
        <Discover />
        <Activities/>
        <Availability />
      </main>
    </div>
  );
}
