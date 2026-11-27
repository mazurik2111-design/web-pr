# Практична робота №9 — Варіант 1: Запис на консультацію

## Як запустити
1. Скопіюйте папку `app/` у ваш Next.js-проєкт (App Router).
   Якщо у вас вже є `app/page.tsx` — замініть його.
2. Встановіть Zod (версія 4):
   npm install zod
3. Запустіть проєкт:
   npm run dev
4. Відкрийте http://localhost:3000

## Структура
app/
├── actions.ts                      — Server Action + схема Zod
├── page.tsx                        — сторінка із заголовком і формою
└── components/
    ├── RequestForm.tsx             — клієнтська форма (useActionState)
    └── RequestForm.module.css      — стилі форми

## Поля форми
- fullName — ПІБ студента (мінімум 2 символи)
- email — коректний email
- topic — select: HTML, CSS, Next.js
- details — запитання до викладача (мінімум 10 символів)

Після успіху: «Запит на консультацію перевірено!»
