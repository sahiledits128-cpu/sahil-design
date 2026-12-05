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

## 5. Running Locally & Free Deployment (Vercel / Netlify)
- Install dependencies: `npm install`
- Run locally: `npm run dev`
- Production build: `npm run build` (outputs to `dist/`)
- **Vercel / Netlify**: Connect the repository, keep build command `npm run build` and output directory `dist`.
