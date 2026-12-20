import clsx from "clsx";
import styles from "./CategoryFilter.module.css";

// Розмітка для прикладу: активна кнопка має клас styles.active і aria-pressed={true}.
// Кнопки категорій створіть з масиву categories, число — кількість мітапів у категорії.
export function CategoryFilter() {
  return (
    <div className={styles.filter} role="group" aria-label="Категорії">
      <button
        type="button"
        className={clsx(styles.chip, styles.active)}
        aria-pressed={true}
      >
        Усі <span className={styles.count}>20</span>
      </button>
      <button type="button" className={styles.chip} aria-pressed={false}>
        Frontend <span className={styles.count}>4</span>
      </button>
    </div>
  );
}
