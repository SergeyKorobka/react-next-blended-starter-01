import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { FilterInfo } from "@/components/FilterInfo/FilterInfo";
import { MeetupList } from "@/components/MeetupList/MeetupList";
import styles from "./App.module.css";

export function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Афіша IT-мітапів</h1>
          <p className={styles.subtitle}>
            Зустрічі для розробників, дизайнерів і всіх, хто росте в IT.
          </p>
        </div>
        <CategoryFilter />
        <FilterInfo />
        <MeetupList />
      </main>
      <Footer />
    </div>
  );
}
