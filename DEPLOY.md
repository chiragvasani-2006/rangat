# Deployment Guide — RANGAT Digital

## 1. Prerequisites
- Node.js 20.9+ (note: installed `@firebase/*` packages target Node `>=24.12.0` if upgrading later).
- Firebase project `rangat-d3da2` upgraded to the **Blaze** plan with a billing budget alert.
- Commercial hosting plan (Vercel Pro or Firebase App Hosting — Vercel Hobby is non-commercial only per `docs/04_TRD.md`).

## 2. Firebase Console Setup
1. **Firestore → Rules**: paste `firestore.rules` (`allow read, write: if false;`) and publish.
2. **Firestore → Indexes**: create composite indexes when prompted (e.g. `orders(status, createdAt desc)` and `sites(status, expiresAt)`).
3. **Authentication**: enable **Email/Password** and create the founder/admin user.
4. **Service Account**: Project Settings → Service Accounts → Generate new private key. Keep the JSON file **outside** this repository.
5. **Storage**: enable Firebase Storage and publish `storage.rules` (`allow read, write: if false;`).
6. **Storage CORS** (needed for direct admin browser PUT uploads via signed URLs): apply a CORS rule allowing `PUT` and `GET` with `Content-Type` header from your production origin and `http://localhost:3000`.
   ```json
   [
     {
       "origin": ["https://YOUR_DOMAIN", "http://localhost:3000"],
       "method": ["GET", "PUT", "HEAD"],
       "responseHeader": ["Content-Type"],
       "maxAgeSeconds": 3600
     }
   ]
   ```

## 3. Environment Variables
Copy `.env.example` values into your hosting provider's encrypted environment settings (and local `.env.local` — never commit `.env.local` or `*serviceAccount*.json`):

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`
- `FIREBASE_CLIENT_EMAIL` (server only)
- `FIREBASE_PRIVATE_KEY` (server only, keep `\n` escapes)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (country code + digits only, e.g. `91...`)
- `NEXT_PUBLIC_SITE_URL` (production origin, no trailing slash, e.g. `https://YOUR_DOMAIN`)

## 4. Verify Firebase & Grant Admin Claim
Run locally after populating `.env.local`:

```bash
node --env-file=.env.local scripts/test-firebase.mjs
node --env-file=.env.local scripts/make-admin.mjs your@email.com
```

Confirm `test-firebase.mjs` prints:
- `Server write: OK`
- `Public access blocked: OK`

Then sign in at `/admin/login` (log out and back in if you granted the admin claim while already signed in).

## 5. Build & Launch Checks
1. Run `npm run build` and verify zero TypeScript/build errors.
2. Verify `/robots.txt` disallows `/admin` and `/w`, and `/sitemap.xml` lists only public marketing pages.
3. Verify `/admin`, `/admin/orders`, `/admin/sites`, and `/admin/enquiries` redirect logged-out visitors to `/admin/login` and return `X-Robots-Tag: noindex, nofollow, noarchive`.
4. Submit a test order on `/order`: confirm `RG-0001` appears in Firestore `orders` and WhatsApp opens with the prefilled message.
5. In `/admin/orders/[id]`: click **Create celebration site**, upload a test image, preview draft, set optional passcode, publish, and open `/w/[slug]` on a real phone (check music tap-to-play, gift opening, surprise reveal, letters modal, QR download, and share sheet).
6. Confirm rate limiting in multi-instance/serverless deployments: the built-in limiter in `src/lib/utils/rate-limit.ts` is in-memory per instance (upgrade to Upstash Redis or platform WAF rules if scaling across many instances).
7. Remove or revoke any test orders, test sites, and test media before sharing publicly.

## 6. Pre-Launch Owner Tasks
- Check domain availability, Instagram handle, and trademark for `"RANGAT"` (`docs/02_BRAND.md`).
- Resolve every open item in `docs/08_DECISIONS.md`.
- Review and remove `"Draft"` banners from `/privacy`, `/terms`, and `/refund` once approved.
