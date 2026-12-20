import seed from "../../server/db.seed.json";

// Задача 1. Вкажіть тип даних через приведення: категорії — масив Category,
// мітапи — масив Meetup. Імпортуйте типи через import type.
export const categories = seed.categories;

export const initialMeetups = seed.meetups;
