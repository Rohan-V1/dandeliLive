import Availability from "../../components/Availability/Availability";
import Discover from "../../components/Discover/Discover";
import Footer from "../../components/Footer/Footer";
import Hero from "../../components/Hero/Hero";
import Navbar from "../../components/Navbar/Navbar";
import Activities from "../../components/Activities/ExperienceCarousel";
import NearbyPlaces from "../../components/NearbyPlaces/NearbyPlaces";
import Stays from "../../components/Stays/Stays";
import Inclusions from "../../components/Inclusions/Inclusions";
import styles from "./home.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      <Navbar />
      <main>
        <Hero />
        <Discover />
        <Stays />
        <Inclusions />
        <Activities/>
        <NearbyPlaces />
        <Availability />
      </main>
      <Footer />
    </div>
  );
}
