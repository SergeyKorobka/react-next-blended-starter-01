import clsx from "clsx";
import { Heart, MapPin } from "lucide-react";
import styles from "./MeetupCard.module.css";

// Статична розмітка однієї картки. Значення замініть даними мітапу з пропсів.
// Іконки: Wifi — для онлайн-мітапу, MapPin — для офлайн. Check — у кнопці «Ви записані».
// Форматування дати й ціни — функції formatDate і formatPrice з @/utils/format.
export function MeetupCard() {
  return (
    <li className={styles.card}>
      <div className={styles.cover}>
        <img
          className={styles.image}
          src="/images/covers/m-02.webp"
          alt=""
          loading="lazy"
        />
        <span className={styles.badge}>Sold out</span>
        <button
          type="button"
          className={clsx(styles.save, styles.saved)}
          aria-pressed={true}
          aria-label="Прибрати зі збережених"
        >
          <Heart size={18} aria-hidden />
        </button>
      </div>

      <div className={styles.body}>
        <p className={styles.date}>11 бер. · 18:30</p>
        <h3 className={styles.title}>
          TypeScript без болю: типи, які допомагають
        </h3>
        <p className={styles.place}>
          <MapPin size={16} aria-hidden />
          Київ
        </p>

        <div className={styles.speaker}>
          <img
            className={styles.avatar}
            src="/images/avatars/andrii-melnyk.webp"
            alt=""
            width={36}
            height={36}
            loading="lazy"
          />
          <div>
            <p className={styles.speakerName}>Андрій Мельник</p>
            <p className={styles.speakerRole}>Frontend Lead</p>
          </div>
        </div>

        <div className={styles.footer}>
          <div>
            <p className={styles.price}>200 ₴</p>
            <p className={styles.seats}>Залишилось місць: 12</p>
          </div>
          <button type="button" className={styles.join}>
            Приєднатися
          </button>
        </div>
      </div>
    </li>
  );
}

// Інші стани (імпортуйте іконки Check і Wifi з lucide-react, коли знадобляться).
// Варіанти кнопки:
// <button className={clsx(styles.join, styles.joined)} disabled>
//   <Check size={16} aria-hidden />
//   Ви записані
// </button>
// Немає місць — кнопка disabled з текстом «Приєднатися», а під ціною «Місць немає».
