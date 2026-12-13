import Activities from "../../../components/Activities/ExperienceCarousel";
import Footer from "../../../components/Footer/Footer";
import Navbar from "../../../components/Navbar/Navbar";
import ResortHero from "../../../components/ResortHero/ResortHero";
import StayAbout from "../../../components/StayAbout/StayAbout";
import { stayDetails } from "../../../components/StayDetails/stayDetails";
import StayFood from "../../../components/StayFood/StayFood";
import StayGallery from "../../../components/StayGallery/StayGallery";
import StayRooms from "../../../components/StayRooms/StayRooms";
import { getStay } from "../../../components/Stays/stayData";
import styles from "./riversideStay.module.css";

const stay = getStay("riverside");

export default function RiversideStay() {
  return (
    <>
      <Navbar homeHref="/" />
      <main className={styles.page}>
        <ResortHero stay={stay} />
        <StayAbout stay={stay} />
        <StayRooms stay={stay} />
        <StayGallery stayName={stay.name} categories={stayDetails[stay.slug].gallery} />
        <Activities />
        <StayFood />
      </main>
      <Footer homeHref="/" />
    </>
  );
}
