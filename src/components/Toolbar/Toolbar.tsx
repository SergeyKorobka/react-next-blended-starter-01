import { useId } from "react";
import styles from "./Toolbar.module.css";

export function Toolbar() {
  const sortId = useId();

  return (
    <div className={styles.toolbar}>
      <label className={styles.toggle}>
        <input className={styles.checkbox} type="checkbox" />
        Лише збережені
      </label>
      {/* Додаткова задача: сортування */}
      <div className={styles.sort}>
        <label htmlFor={sortId}>Сортування</label>
        <select id={sortId} className={styles.select}>
          <option value="date">Спершу найближчі</option>
          <option value="price">Спершу дешевші</option>
          <option value="-price">Спершу дорожчі</option>
        </select>
      </div>
    </div>
  );
}
