import styles from "./FilterInfo.module.css";

export function FilterInfo() {
  return (
    <div className={styles.container}>
      <p>Знайдено мітапів: 0</p>
      <button type="button" className={styles.reset}>
        Скинути фільтр
      </button>
    </div>
  );
}
