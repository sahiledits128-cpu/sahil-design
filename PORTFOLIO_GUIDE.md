# Sahil Design — Portfolio Maintenance & Deployment Guide

All personal details, navigation links, skill groups, projects, services, education entries, and contact settings live in one centralized file:

`src/config/portfolioConfig.ts`

## 1. Updating Personal Details & Contact Links
Edit `portfolioConfig.personal` in `src/config/portfolioConfig.ts`:
- `fullName`, `brandName`, `monogram`, `role`, `location`
- `heroHeadline`, `heroIntro`, `aboutLead`, `aboutBody`
- `email`, `instagramHandle`, `instagramUrl`, `whatsappNumber`, `whatsappUrl`

## 2. Adding or Replacing Portfolio Project Images
1. Place your real design exports (`.jpg`, `.png`, `.webp`) inside `public/work/` (create the folder if needed).
2. In `src/config/portfolioConfig.ts`, locate the entry inside `projects` and set:
   - `image: "/work/your-design-file.jpg"`
   - `imageAlt: "Descriptive alt text for your artwork"`
   - `isConceptPlaceholder: false`
   - `statusLabel: "Published Work"` (or `"Client Project"` / `"Personal Project"`)
   - `toolsPlaceholder: "Photoshop · Illustrator"` (only tools you actually used)

When `image` is empty (`""`), the site automatically renders a clearly labeled Concept Demonstration artboard.

## 3. Editing Categories, Services & Skills
- **Categories**: Update `portfolioConfig.categories` and ensure each project's `category` matches one of those values.
- **Services**: Edit titles, descriptions, and `deliverableExamples` in `portfolioConfig.services`.
- **Skill Groups**: Update `confirmedFocus` and `toolsNote` inside `portfolioConfig.skillGroups`.

## 4. Enabling Real Contact Form Delivery (Optional)
By default, the contact form runs in honest front-end demo mode and opens pre-filled Email (`mailto:`) or WhatsApp (`wa.me`) messages.
To receive direct form submissions without a custom server:
1. Create a free form endpoint on Formspree or Web3Forms.
2. Paste the endpoint URL into `portfolioConfig.contact.contactFormEndpoint`.

## 5. Google Analytics 4 (GA4) Setup
1. Create a Google Analytics 4 property and copy your **Measurement ID** (`G-XXXXXXXXXX`).
2. Paste it into `portfolioConfig.analytics.googleAnalyticsId` in `src/config/portfolioConfig.ts` (or set `VITE_GA_MEASUREMENT_ID` in your hosting environment).

## 6. Running Locally & Deployment (GitHub Pages / Custom `.com` Domain)
- Install dependencies: `npm install --legacy-peer-deps`
- Run locally: `npm run dev`
- Production build: `npm run build` (outputs to `dist/` with WebP images and relative `./` paths)
- **GitHub Pages (important — avoids blank white page)**:
  1. Do **not** set Pages Source to "Deploy from a branch (`main` / `root`)" — GitHub cannot run unbuilt `.tsx` source files directly.
  2. Push your repository to GitHub (the included `.github/workflows/deploy.yml` builds `dist/` automatically).
  3. In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
- **Custom `.com` Domain**: Once you purchase a domain (e.g. `sahilranabhat.com` or `sahildesign.com`), add it under **Settings → Pages → Custom domain** and update the `<loc>` URL in `public/sitemap.xml` and `public/robots.txt`.
- **Vercel / Netlify**: Connect the repository, keep build command `npm run build` and output directory `dist`.
