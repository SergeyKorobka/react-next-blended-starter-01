// Задача 1. Опишіть типи даних застосунку.
// Поля й підказки — у коментарях. Подивіться на дані в src/data/meetups.json.

// CategoryId — union з шести рядків: "frontend", "backend", "ai", "devops", "design", "career"
export type CategoryId = string;

// Category: id (CategoryId), name (рядок)
export type Category = unknown;

// MeetupFormat — union: "online" | "offline"
export type MeetupFormat = string;

// Speaker: name, role (рядки), avatar (рядок або null)
export type Speaker = unknown;

// Meetup:
//   id — рядок, лише для читання
//   title, description — рядки
//   category — CategoryId, format — MeetupFormat
//   city, address, link — рядок або null
//   date ("YYYY-MM-DD"), time ("HH:MM") — рядки
//   durationMin, price, capacity, seatsLeft — числа
//   speaker — Speaker, coverImage — рядок, tags — масив рядків, createdAt — рядок
export type Meetup = unknown;

// CategoryFilterValue — CategoryId або рядок "all"
export type CategoryFilterValue = string;

// Додаткова задача. SortOption — union: "date" | "price" | "-price"
export type SortOption = string;
