---
company: 'Sezam4Mam'
role: 'Full-stack інженер та архітектор (єдиний розробник)'
start: '2024-11'
details: 'додатковий проєкт'
concurrent: true
summary: 'E-commerce платформа, внутрішня адмінпанель і система інтеграції з обліком складу для роздрібного магазину товарів для мам і малюків.'
stack: 'TypeScript, Astro, SolidJS, React, TanStack Query, TanStack Table, Tailwind CSS, shadcn/ui, Zod, Firebase (Cloud Functions Gen2, Firestore, Auth, Storage, Emulators), C# (.NET Framework 4.8), MS SQL Server, BigQuery, GitHub Actions, Turborepo, pnpm.'
---

- Архітектура та розробка TypeScript-монорепозиторію (pnpm + Turborepo): статична вітрина (Astro, SolidJS), внутрішня адмінпанель (React, TanStack Query, TanStack Table, shadcn/ui, Tailwind CSS), serverless-бекенд (Firebase Cloud Functions Gen2, Firestore, Storage) і спільні пакети домену та даних із Zod-валідацією й рольовими правилами безпеки.
- Реалізація інтерактивного конструктора наборів товарів і структурованої обробки замовлень із серверним розрахунком цін, тригерами Firestore, сповіщеннями в Telegram і локальною розробкою на Firebase Emulator Suite.
- Проєктування двопотокової синхронізації з локальної Windows-БД обліку магазину (MS SQL Express / TorgSoft) у хмару через легкий дельта-агент на C# (.NET Framework 4.8) із локальним SHA-256 хешуванням, версіонованим ідемпотентним протоколом, перевірками цілісності та шифруванням секретів через DPAPI.
- Проєктування гібридного каталогу (SSG + живий шар): дерево тегів, фільтри за розділами, підготовка зображень у браузері, оптимізація фото в Astro (AVIF/WebP), оновлення залишків і цін з одного документа Firestore та інкрементальна публікація через GitHub Actions.
- Опрацювання поетапної архітектури єдиного кошика, інтеграції онлайн-оплат та аналітики на базі BigQuery (SQL-представлення) і Looker Studio.
