# Owner decisions (fill before launch)
Until filled, the site shows "Confirmed on order".
- Premium Wedding delivery days:
- Revisions, Silver packages:
- Revisions, Gold Wedding:
- Hosting renewal price after year 1:
- Custom domain paid by:
- Advance payment and refund rule:

## Additional open items before launch
- Domain, Instagram handle, and trademark check for "RANGAT" (`docs/02_BRAND.md`):
- Finalize & approve Draft policy pages (`/privacy`, `/terms`, `/refund`):
- Confirm meaning of "Personalized URL" for v1 (currently `/w/[chosen-slug]`):
- Populate `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY` in `.env.local` (`scripts/test-firebase.mjs` failed with missing `private_key` during Phase 14 check):
- Set `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_SITE_URL` in production environment:
- Confirm Storage CORS policy is applied for direct signed-URL uploads from the admin panel:
- Run `scripts/make-admin.mjs your@email.com` to grant the `admin: true` claim:
- Verify a live test order → site creation → upload → publish → real-phone walkthrough (and delete test data afterward):
- Decide whether to add persistent distributed rate limiting (e.g. Redis/WAF) beyond the per-instance in-memory limiter (`src/lib/utils/rate-limit.ts`):
- Confirm Node runtime version on hosting (installed `@firebase/*` packages warn targeting Node `>=24.12.0`; tested build on Node `v22.22.0`):
