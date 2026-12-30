# Aachi Mess (Veg & Non-Veg) — Restaurant Website

A fast, mobile-first, light-themed restaurant website built for **Aachi Mess (ஆச்சி மெஸ் A/c)** on Salem Main Road, Chinnasalem, Tamil Nadu.

> **Client Review Notice:** Several details (menu prices, opening hours, phone confirmation, halal badge status, and brand story copy) are currently configured with provisional demo values from the supplied signboard and Google listing screenshots. Review the [Owner Confirmation Checklist](#owner-confirmation-checklist) before publishing live.

---

## 1. Technologies Used

- **React 19** + **TypeScript** (strict mode)
- **Vite** (fast development server and production bundler)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (subtle animations that respect `prefers-reduced-motion`)
- **Lucide React** (lightweight vector icons)
- **Self-hosted Fonts** (`@fontsource-variable/fraunces`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource/noto-sans-tamil`)
- **Sharp** (local image optimization to WebP + JPEG)
- **ESLint** + **TypeScript (`tsc`)**

---

## 2. Folder Structure

```text
aachi/
├── public/
│   ├── images/          # Optimized WebP + JPEG images served directly
│   ├── _headers         # Security headers for Netlify & Cloudflare Pages
│   ├── favicon.svg      # Brand favicon
│   ├── robots.txt       # Search engine crawler instructions
│   └── sitemap.xml      # Sitemap (update domain placeholder before launch)
├── scripts/
│   └── optimize-images.mjs  # Converts raw images into sized WebP & JPEG assets
├── src/
│   ├── assets/
│   │   └── raw/         # Source photos before running optimize-images
│   ├── components/      # Reusable UI sections & interactive components
│   ├── data/
│   │   ├── menu.ts      # Menu categories & dish data
│   │   ├── restaurant.ts # Business info, phone, WhatsApp, address, hours, story
│   │   └── reviews.ts   # Customer review snapshots & Google listing link
│   ├── lib/
│   │   ├── format.ts    # INR price formatter, tel: & WhatsApp URL builders
│   │   └── images.ts    # Image dimensions & aspect ratio manifest
│   ├── styles/
│   │   └── index.css    # Tailwind theme tokens & accessibility styles
│   ├── App.tsx          # Main single-page layout
│   ├── main.tsx         # App entry & font imports
│   └── vite-env.d.ts    # Vite client type definitions
├── .env.example         # Public environment variable template (never put secrets here)
├── .gitignore           # Excludes node_modules, dist, and .env files
├── index.html           # SEO metadata, Open Graph tags, JSON-LD schema
├── package.json         # Dependencies and scripts
├── tsconfig*.json       # TypeScript configuration
├── vercel.json          # Vercel build & HTTP security headers config
└── vite.config.ts       # Vite & Tailwind plugin setup
```

---

## 3. Prerequisites

Install the following on your computer before running the project:

1. **Node.js (v20 or newer)** — includes `npm`: https://nodejs.org/
2. **Git** — for version control and pushing to GitHub: https://git-scm.com/
3. **Code Editor** — such as Visual Studio Code: https://code.visualstudio.com/

---

## 4. Installation & Local Development

Open a terminal inside the project folder (`d:\Downloads\aachi`) and run:

```bash
# 1. Install all dependencies
npm install

# 2. Start the local development server
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

---

## 5. Validation & Production Build Commands

Run these commands before committing or deploying:

```bash
# Check TypeScript types
npm run typecheck

# Check code quality and React rules
npm run lint

# Build the production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## 6. How to Edit Restaurant Details

Open `src/data/restaurant.ts`. You can update:

- **Name & Tamil title:** `name`, `tamilName`, `subBrandName`, `tamilTagline`
- **Trust badges:** Toggle `confirmed: true` or `false` on items in `trustBadges` (for example, enable `halal-status` **only** after the owner confirms halal certification/status)
- **Opening hours:** Update `hours.schedule` and `hours.summary` once every weekday's schedule is confirmed
- **Story section:** Replace `story.paragraphs` and remove `placeholderNotice` once the owner provides their real story
- **Social links:** Add verified Instagram/Facebook URLs to `socialLinks`

---

## 7. How to Update Menu Items & Prices

Open `src/data/menu.ts`:

- Edit `MENU_ITEMS` to add, remove, or rename dishes.
- Update `priceInr` with actual rupee prices and set `isDemoPrice: false`.
- Set `isConfirmedDish: true` for verified items.
- Set `dietary` to `'veg'` or `'non-veg'` and optional `spiceLevel` (`'mild' | 'medium' | 'spicy'`).

---

## 8. How to Replace Demo Images with Real Photographs

1. Take clear, well-lit horizontal photos (4:3 for dish cards, 16:9 for the hero banner).
2. Save them inside `src/assets/raw/` using the matching key names from `src/lib/images.ts`:
   - `hero-biryani.jpg`
   - `banana-leaf-meals.jpg`
   - `grill-chicken.jpg`
   - `chicken-tikka.jpg`
   - `chicken-shawarma.jpg`
   - `chicken-65.jpg`
   - `parotta-salna.jpg`
   - `idli-dosa-tiffin.jpg`
   - `south-indian-beverages.jpg`
3. Run the optimizer script:
   ```bash
   npm run optimize-images
   ```
   This creates properly sized `.webp` and fallback `.jpg` files in `public/images/`.

---

## 9. How to Configure Phone, WhatsApp, and Google Maps

In `src/data/restaurant.ts`:

- **Telephone:** Update `phone.display` (e.g., `074486 93825`) and `phone.e164` (`+917448693825`).
- **WhatsApp:** Update `whatsapp.numberE164Digits` (country code + digits only, no `+`, e.g., `917448693825`) and `whatsapp.defaultMessage`.
- **Google Maps Directions:** Update `maps.directionsUrl` with the verified Google Maps share link for the restaurant.
- **Google Maps Embed (Optional):** Copy `.env.example` to `.env` and set `VITE_GOOGLE_MAPS_EMBED_URL` if the owner gives you an exact Google Maps Embed `iframe` `src` URL.

---

## 10. Deploying with GitHub & Vercel (Recommended)

### Step A: Push to GitHub

1. Create a free account at https://github.com if you don't have one.
2. Create a **New Repository** (e.g., `aachi-mess-website`). Do not initialize it with a README if pushing an existing folder.
3. Open a terminal in your project folder and verify everything builds cleanly (`npm run typecheck`, `npm run lint`, `npm run build`).
4. Never commit `.env` files or API keys. Check `.gitignore` includes `.env`.
5. Run:
   ```bash
   git init
   git add .
   git commit -m "Initial Aachi Mess website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/aachi-mess-website.git
   git push -u origin main
   ```

### Step B: Deploy to Vercel

1. Sign in to https://vercel.com using your GitHub account.
2. Click **Add New Project** → **Import** `aachi-mess-website`.
3. Vercel automatically detects Vite. Confirm these settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
5. Once live, open the generated `https://...vercel.app` link on your phone and desktop to test all buttons, filters, Call links, WhatsApp links, and Maps directions.

### Step C: Connect a Custom Domain (Optional)

1. In your Vercel project dashboard, open **Settings → Domains**.
2. Add the restaurant's domain (e.g., `aachimess.in`) and update your domain registrar's DNS records (`A` / `CNAME`) as shown by Vercel.
3. Update the canonical URL and Open Graph URLs in:
   - `index.html`
   - `public/robots.txt`
   - `public/sitemap.xml`
   - `.env` (`VITE_SITE_URL`)

---

## 11. SEO & Google Search Console

1. After connecting your live domain, verify `index.html` JSON-LD `<script type="application/ld+json">` reflects confirmed phone, opening hours, and URL.
2. Visit [Google Search Console](https://search.google.com/search-console) and add your domain property.
3. Verify ownership via DNS TXT record (recommended when using a custom domain).
4. Submit `https://your-domain.com/sitemap.xml` under **Sitemaps**.

---

## 12. Security Configuration

- `vercel.json` sets `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and a restrictive `Content-Security-Policy` tailored to self-hosted fonts/assets and on-demand Google Maps embeds.
- `public/_headers` provides equivalent headers for Netlify or Cloudflare Pages.
- **Important for GitHub Pages:** GitHub Pages does **not** apply `vercel.json` or `public/_headers` custom HTTP response headers. If deploying to GitHub Pages, you would also need to set Vite `base: '/<repo-name>/'` in `vite.config.ts`. Vercel is recommended because it provides custom security headers out of the box.

---

## 13. Owner Confirmation Checklist

Confirm these items with the restaurant owner before removing demo notices:

1. **Official Name & Branding:** Confirm `"Aachi Mess (Veg & Non-Veg)"` / `"ஆச்சி மெஸ் A/c"` and whether `"Aachi Hot King"` should be featured equally.
2. **Phone & WhatsApp Number:** Confirm whether `074486 93825` is active for calls and WhatsApp (signboard also shows older numbers).
3. **Opening Hours:** Confirm opening time and daily schedule (listing only shows `Closes 10:30 PM`).
4. **Menu & Prices:** Replace all `Demo price` entries in `src/data/menu.ts` with printed menu items and prices; confirm whether Desserts or Chinese items should be expanded.
5. **Halal Status:** Confirm whether the restaurant holds valid halal certification before enabling the `halal-status` badge in `src/data/restaurant.ts`.
6. **Story & Photos:** Replace draft story copy and placeholder/demo food images with authentic owner photos and history.
7. **Customer Reviews:** Confirm permission to quote Google review snippets and add direct Google review links in `src/data/reviews.ts`.

---

## 14. Known Limitations & Future Expansion

- **Static Site Only:** Currently has no database, cart, online payment gateway, or admin login.
- **WhatsApp Shortcut:** Clicking WhatsApp opens a pre-filled chat message; orders are confirmed manually by the restaurant staff.
- **When to Add a Backend:** Add a secure backend (e.g., Supabase / serverless API + Stripe or Razorpay) only if the owner later needs live menu editing from a dashboard, table reservation storage, or online checkout.
