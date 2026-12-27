# TRD

## Stack
Next.js (latest stable, App Router), React, TypeScript strict, Tailwind CSS (CSS-first @theme),
Motion (import from "motion/react"), Firebase Auth + Firestore + Storage, zod for validation.

## Rules
- Server Components by default; "use client" only for interaction.
- All database and storage access goes through server code using Firebase Admin SDK.
- Secrets only in .env.local; commit .env.example only.
- One app. Customer sites are data rendered by block components, never a new codebase per customer.

## Folders
src/app/(marketing)/ , src/app/w/[slug]/ , src/app/admin/ , src/app/api/
src/components/{ui,layout,motion,home,packages,order,blocks,admin}/
src/lib/{firebase,validation,utils}/ , src/data/ , src/styles/

## Server endpoints
POST /api/orders, POST /api/enquiries (zod, honeypot field, rate limit).
Admin actions: server actions that verify the session cookie and the admin claim.
Uploads: admin only, signed URLs, type and size checks (image 8 MB, video 100 MB, audio 10 MB).

## Privacy
/w/[slug] is noindex, slug is hard to guess unless the customer chooses one, optional passcode (stored hashed).
Delete media on request. Use only licensed or royalty-free music.

## Hosting and cost
- Firebase Storage needs the Blaze (pay as you go) plan. Set a budget alert.
- Vercel's free Hobby plan is for non-commercial use; use a paid plan or Firebase App Hosting.
- Compress images; prefer short videos.
