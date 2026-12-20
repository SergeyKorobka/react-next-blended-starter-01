import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { Toolbar } from "@/components/Toolbar/Toolbar";
import { MeetupList } from "@/components/MeetupList/MeetupList";
import styles from "./App.module.css";

// Компонент EmptyState уже готовий: рендерте його, коли після фільтрів мітапів немає:
// <EmptyState
//   title="Нічого не знайдено"
//   text="Спробуйте іншу категорію або вимкніть фільтр «Лише збережені»."
// />

export function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Афіша IT-мітапів</h1>
          <p className={styles.subtitle}>
            Онлайн і офлайн-зустрічі для розробників, дизайнерів і всіх, хто
            росте в IT.
          </p>
        </div>
        <CategoryFilter />
        <Toolbar />
        <MeetupList />
      </main>
      <Footer />
    </div>
  );
}
