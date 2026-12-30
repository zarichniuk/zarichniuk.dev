---
company: 'Sezam4Mam'
role: 'Full-Stack Engineer & Architect (Sole Developer)'
start: '2024-11'
details: 'Side project'
concurrent: true
summary: 'E-commerce platform, internal staff portal and POS/inventory integration system for a maternity and baby goods retail store.'
stack: 'TypeScript, Astro, SolidJS, React, TanStack Query, TanStack Table, Tailwind CSS, shadcn/ui, Zod, Firebase (Cloud Functions Gen2, Firestore, Auth, Storage, Emulators), C# (.NET Framework 4.8), MS SQL Server, BigQuery, GitHub Actions, Turborepo, pnpm.'
---

- Architecting and developing a pnpm + Turborepo TypeScript monorepo spanning a static storefront (Astro, SolidJS), an internal admin SPA (React, TanStack Query, TanStack Table, shadcn/ui, Tailwind CSS), a serverless backend (Firebase Cloud Functions Gen2, Firestore, Storage) and shared domain/data packages with Zod schema validation and role-based security rules.
- Implementing an interactive product-bundle builder and structured order pipeline with server-side price enrichment, Firestore triggers, Telegram bot notifications and a full local development environment on the Firebase Emulator Suite.
- Designing a two-stream synchronization architecture from an on-premise Windows POS/inventory database (MS SQL Express / TorgSoft) to the cloud via a lightweight C# (.NET Framework 4.8) delta-sync agent with local SHA-256 hashing, versioned idempotent ingestion, sanity checks and DPAPI-encrypted secrets.
- Architecting a hybrid static-plus-live catalog system with tag-tree taxonomy, section-scoped filters, browser-side image preparation, Astro image optimization (AVIF/WebP), single-document live stock/price overlays and incremental CI/CD publishing via GitHub Actions.
- Designing the phased architecture for unified cart/checkout, payment gateway integration and a BigQuery + Looker Studio analytics layer backed by SQL views.
