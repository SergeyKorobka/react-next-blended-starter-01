import { MeetupCard } from "@/components/MeetupCard/MeetupCard";
import styles from "./MeetupList.module.css";

export function MeetupList() {
  return (
    <ul className={styles.list}>
      <MeetupCard />
    </ul>
  );
}
