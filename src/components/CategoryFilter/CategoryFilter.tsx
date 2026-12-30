import clsx from "clsx";
import styles from "./CategoryFilter.module.css";

export function CategoryFilter() {
  return (
    <div className={styles.filter}>
      <button type="button" className={clsx(styles.chip, styles.active)}>
        Усі
      </button>
      <button type="button" className={styles.chip}>
        Frontend
      </button>
    </div>
  );
}
