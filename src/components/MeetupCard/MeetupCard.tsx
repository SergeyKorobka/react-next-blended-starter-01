import { MapPin } from "lucide-react";
import styles from "./MeetupCard.module.css";

export function MeetupCard() {
  return (
    <li className={styles.card}>
      <img
        className={styles.image}
        src="/images/covers/m-01.webp"
        alt="Назва мітапу"
      />
      <div className={styles.body}>
        <p className={styles.date}>4 березня</p>
        <h2 className={styles.title}>Назва мітапу</h2>
        <p className={styles.description}>Опис мітапу</p>
        <p className={styles.city}>
          <MapPin size={16} aria-hidden />
          Місто
        </p>
      </div>
    </li>
  );
}
