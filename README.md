# Meetly — blended-заняття 01

Шаблон командної практики курсу React+Next (модулі 1–2: TypeScript, компоненти й стан).
Технічне завдання — на сторінці «Заняття 01 / Завдання» в Notion.

## Підготовка (Team Lead)

1. **Use this template** → **Create a new repository**, тип **Public**.
2. **Settings → Collaborators** → додай учасників команди.

## Запуск (кожен учасник)

```bash
git clone <посилання-на-репозиторій-команди>
cd <назва-репозиторію>
npm install
```

2. `npm run dev`.

Застосунок відкривається за адресою http://localhost:5173.

## Робота в команді

Драйвер перед своїм етапом:

```bash
git switch main
git pull
git switch -c task-1
```

Після етапу: `git add .`, `git commit -m "Complete task 1"`, `git push -u origin task-1`, Pull Request у `main`. Наступний драйвер починає лише після злиття попереднього PR.

## Що вже є в шаблоні

типи-заготовки, дані мітапів у `src/data/meetups.json`, обкладинки й аватари в `public/images`, усі компоненти з розміткою і стилями (без логіки), функції `formatDate` і `formatPrice` у `src/utils/format.ts`.

Місця для коду позначено коментарями «Задача N». Перед кожним PR: `npm run lint` і `npm run build` без помилок.
