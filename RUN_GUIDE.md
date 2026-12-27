# RANGAT Digital — Complete VS Code Setup & Run Guide

Follow this step-by-step guide from top to bottom after opening the `rangat` folder in VS Code.

---

## 1. What You Need Installed
- **Node.js LTS** (`20.9+` required; note that the installed `@firebase/*` packages print a warning recommending Node `24.12+`, though the app builds and runs on Node `22.22+`). Check with:
  ```bash
  node -v
  npm -v
  ```
- **Git** (`git --version`)
- **VS Code**
  - Helpful VS Code extensions: **ESLint**, **Tailwind CSS IntelliSense**, **Prettier**

---

## 2. Open the Project in VS Code
1. Open VS Code.
2. Go to **File → Open Folder...** and select the `rangat` folder.
3. Open the built-in terminal with **Ctrl + `** (backtick) or **Terminal → New Terminal**.
4. Install dependencies (skip if `node_modules` is already present, or run to be sure):
   ```bash
   npm install
   ```

> **Optional quick test without Firebase:**
> You can start the website immediately even before filling Firebase credentials:
> ```bash
> npm run dev
> ```
> Open **http://localhost:3000**. All public pages, Hero, Packages, Category pages, and 5 interactive Demos work immediately without Firebase. Firebase credentials are only needed for `/order` saving to Firestore, `/contact` enquiries, `/admin`, uploads, and `/w/[slug]`.

---

## 3. Configure `.env.local`
1. In the VS Code Explorer, make sure hidden files are visible (you should see `.env.local` and `.env.example` in the project root).
2. If `.env.local` is missing, copy `.env.example` and rename the copy to `.env.local`.
3. Fill in every value below (**never** share, screenshot, or commit `.env.local`):

```env
# Firebase client (public — from Firebase Console > Project settings > Your apps > Web app)
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=rangat-d3da2
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your-measurement-id

# Firebase Admin (server only — from Project settings > Service accounts > Generate new private key)
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@rangat-d3da2.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY_HERE\n-----END PRIVATE KEY-----\n"

# Contact (country code + digits only, no +, no spaces)
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210

# Public site URL (for local dev leave blank or use http://localhost:3000)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Important tip for `FIREBASE_PRIVATE_KEY`:**
> Copy the `private_key` string from the downloaded service account JSON **exactly as it appears inside double quotes**, keeping all `\n` characters intact. Keep the downloaded `.json` key file **outside** the `rangat` folder.

---

## 4. Firebase Console Setup (Project `rangat-d3da2`)
Do each of these once in [Firebase Console](https://console.firebase.google.com/):

1. **Firestore Database → Rules**
   - Paste the contents of `firestore.rules` (`allow read, write: if false;`).
   - Click **Publish**.
2. **Authentication → Sign-in method**
   - Enable **Email/Password**.
   - Go to **Authentication → Users → Add user** and create your admin email + strong password.
3. **Project Settings → Service accounts**
   - Click **Generate new private key**.
   - Move the downloaded `.json` file outside the project folder.
   - Copy `client_email` → `FIREBASE_CLIENT_EMAIL` and `private_key` → `FIREBASE_PRIVATE_KEY` in `.env.local`.
4. **Upgrade to Blaze plan & Budget alert**
   - Upgrade to **Blaze (pay as you go)** so Storage works.
   - Set a monthly billing budget alert.
5. **Storage → Rules**
   - Enable Firebase Storage.
   - Paste the contents of `storage.rules` (`allow read, write: if false;`).
   - Click **Publish**.
6. **Storage CORS (required for admin photo/video/audio uploads)**
   - Save this as `cors.json` **outside** the repo:
     ```json
     [
       {
         "origin": ["http://localhost:3000", "https://YOUR_PRODUCTION_DOMAIN"],
         "method": ["GET", "PUT", "HEAD"],
         "responseHeader": ["Content-Type"],
         "maxAgeSeconds": 3600
       }
     ]
     ```
   - Apply it via Google Cloud CLI (`gcloud` / `gsutil`):
     ```bash
     gsutil cors set cors.json gs://YOUR_STORAGE_BUCKET
     ```

---

## 5. Verify Firebase & Make Yourself Admin
Run both commands in the VS Code terminal after saving `.env.local`:

```bash
node --env-file=.env.local scripts/test-firebase.mjs
```
Expected output:
```text
Server write: OK
Public access blocked: OK
```

Then give your Firebase Auth user the `admin: true` claim:
```bash
node --env-file=.env.local scripts/make-admin.mjs your-admin@email.com
```
Expected output:
```text
Admin added: your-admin@email.com (log in again to apply)
```

---

## 6. Run the Project
### Development mode (auto-reloads on edit)
```bash
npm run dev
```
Open **http://localhost:3000** (press `Ctrl + C` in the terminal to stop).

### Production build & local preview
```bash
npm run build
npm run start
```
Open **http://localhost:3000**.

### Lint check
```bash
npm run lint
```

---

## 7. Pages to Open & Test

### Public marketing site
| URL | What to check |
|---|---|
| `http://localhost:3000/` | Hero live name preview, colour spread swatches, occasions, demos, how it works, popular packages, FAQ, final CTA |
| `http://localhost:3000/packages` | All 15 packages, keyboard tabs, cumulative comparison table |
| `http://localhost:3000/birthday` | Birthday page (also `/wedding`, `/anniversary`, `/love-story`, `/surprise`) |
| `http://localhost:3000/demos` | 5 sample demos (also open `/demos/birthday-sample`, `wedding-sample`, `anniversary-sample`, `love-story-sample`, `surprise-sample`) |
| `http://localhost:3000/order` | 4-step order form → creates `RG-0001` in Firestore → opens WhatsApp message |
| `http://localhost:3000/contact` | Enquiry form → saves to Firestore `enquiries` |
| `http://localhost:3000/about` | Brand story & 5 occasion colours |
| `http://localhost:3000/privacy` | Draft privacy policy (also `/terms` and `/refund`) |
| `http://localhost:3000/robots.txt` | Confirms `/admin` and `/w` are disallowed |
| `http://localhost:3000/sitemap.xml` | Confirms only public marketing pages are listed |

### Admin panel (login required — `noindex`, no Analytics)
| URL | What it does |
|---|---|
| `http://localhost:3000/admin/login` | Admin sign-in (Email/Password) |
| `http://localhost:3000/admin` | Dashboard: order counts by status, unpaid/paid, new enquiries |
| `http://localhost:3000/admin/orders` | Filterable orders list |
| `http://localhost:3000/admin/orders/[id]` | Order detail, WhatsApp reply, status/payment/revisions, **Create celebration site** |
| `http://localhost:3000/admin/sites` | List of customer celebration websites |
| `http://localhost:3000/admin/sites/[id]` | Full editor: title, theme colour, slug, optional passcode, media upload, block editor, publish/unpublish/expire |
| `http://localhost:3000/admin/sites/[id]/preview` | Admin-only draft preview |
| `http://localhost:3000/admin/enquiries` | Contact enquiries list & New/Replied toggle |

### Customer celebration site (`noindex`, no Analytics)
| URL | What it does |
|---|---|
| `http://localhost:3000/w/[slug]` | Live celebration website (404 while draft, passcode gate if set, expiry screen after expiry date) |

---

## 8. End-to-End Test Workflow
1. Open `/order`, place a test order, confirm the order number (`RG-0001`) shows and WhatsApp message is generated.
2. Open `/admin` while logged out — confirm it redirects to `/admin/login`.
3. Sign in at `/admin/login`.
4. Open the new order in `/admin/orders/[id]`.
5. Click **Create celebration site**.
6. In the site editor:
   - Edit title, occasion colour, and expiry date → click **Save settings**.
   - Upload an image (max **8 MB**; video max **100 MB**; audio max **10 MB**).
   - Click **Copy ID** on the uploaded image and paste it into a `gallery` block's `"mediaIds": ["..."]` (or `hero` `"photoId"`), then click **Save blocks**.
   - Click **Preview draft** to check the layout.
   - Optionally set a **Passcode**.
   - Click **Publish**.
7. Open `/w/[slug]` in a new browser tab or on your phone (same Wi-Fi using the `Network:` URL printed by `npm run dev`).
8. When finished testing, delete test orders, test sites, and test media before launching.

---

## 9. Common Problems & Fixes

| Problem | Fix |
|---|---|
| `Service account object must contain a string "private_key" property` | `FIREBASE_PRIVATE_KEY` is empty or malformed in `.env.local`. Paste it in double quotes keeping `\n` escapes, then restart `npm run dev`. |
| `"This account does not have admin access"` on `/admin/login` | Run `node --env-file=.env.local scripts/make-admin.mjs your-admin@email.com` and sign in again. |
| `"Upload to Storage failed"` | Verify Blaze plan is enabled, Storage is enabled, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` is correct, and CORS `PUT` rule from Step 4 is applied. |
| `"Could not load orders/sites"` with a Firestore index error | Click the index creation link printed in the VS Code terminal, click **Create Index**, wait 1–2 minutes, and refresh. |
| WhatsApp button links to `/contact` instead of WhatsApp | Set `NEXT_PUBLIC_WHATSAPP_NUMBER` (country code + digits only, e.g. `919876543210`) in `.env.local` and restart `npm run dev`. |
| Port `3000` is already in use | Stop the old server (`Ctrl + C`) or run `npx next dev -p 3001`. |
| `npm run build` fails fetching Google Fonts | Make sure you have internet access during build so `next/font/google` can download `Fraunces`, `Manrope`, and `Noto Serif Gujarati`. |
| Custom cursor doesn't show | By design, it only appears on desktop mouse/trackpad (`pointer: fine` + `hover: hover`) when `prefers-reduced-motion` is off. It hides inside inputs. |

---

## 10. Save Your Work & Go Live
Save changes with Git:
```bash
git status
git add .
git commit -m "ready for launch"
```
Double-check `git status` **never** lists `.env.local` or any `*serviceAccount*.json` file.

Before publishing to customers:
- Fill in all open owner items in **`docs/08_DECISIONS.md`**.
- Review and remove the **"Draft"** badge from `/privacy`, `/terms`, and `/refund`.
- Follow **`DEPLOY.md`** for production hosting (Vercel Pro or Firebase App Hosting).
