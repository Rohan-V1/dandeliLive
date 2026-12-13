import { roomTypes, stayDetails } from "../StayDetails/stayDetails";
import type { Stay } from "../Stays/stayData";
import styles from "./StayRooms.module.css";

export default function StayRooms({ stay }: { stay: Stay }) {
  const { rooms } = stayDetails[stay.slug];

  return (
    <section className={styles.rooms} id="rooms" aria-labelledby="rooms-title">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>ROOMS</p>
          <h2 id="rooms-title">A room for<br /><em>every group.</em></h2>
        </div>
        <p className={styles.intro}>Coming with friends, family or just the two of you? Pick the room that suits your trip.</p>
      </div>

      <ul className={styles.grid}>
        {roomTypes.map((room) => (
          <li key={room.id} className={styles.card}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.image} src={rooms[room.id]} alt={`${room.name} at ${stay.name}`} loading="lazy" decoding="async" />
            <div className={styles.shade} />
            <span className={styles.badge}>{room.tag}</span>
            <div className={styles.text}>
              <h3>{room.name}</h3>
              <p>{room.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
