# Dental Smile - Advanced Dental Care in Ahmedabad

Premium, fast, SEO-optimized dental clinic website built with:
Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion.

## What's included

- Home (`/`)
- About (`/about`)
- Services (`/services`) with detailed SEO sections + FAQ JSON-LD
- Contact (`/contact`) with form + Google Maps embed
- Appointment booking (`/appointment`) with form
- Blog (`/blog`) + article pages (`/blog/[slug]`)
- Modern 404 (`/not-found`)
- LocalBusiness schema (site-wide) + FAQ structured data

## Folder structure

- `app/` - Next.js routes (pages), layouts, API routes, sitemap/robots
- `components/` - reusable UI components
- `lib/` - site data, SEO helpers, structured data helpers
- `styles/` - global Tailwind CSS

## Setup and run locally

### 1) Install Node.js

Make sure Node.js (LTS) is installed and `node`/`npm` are available in your terminal.

### 2) Install dependencies

From the project root:

```powershell
npm install
```

### 3) (Important) Set your production site URL for SEO

Create a `.env.local` file:

```powershell
New-Item .env.local -Force
```

Then edit it and set:

```text
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If you skip this, SEO URLs will default to `http://localhost:3000`.

### 4) Start dev server

```powershell
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:3000`).

## Vercel deployment guide

1. Push this project to GitHub (recommended for Vercel).
2. Open [Vercel](https://vercel.com/) -> **New Project**.
3. Select your repo and set:
   - Framework: **Next.js**
   - Build Command: `npm run build`
   - Output: leave default
4. Add environment variable:
   - `NEXT_PUBLIC_SITE_URL` = your final domain URL
5. Deploy.

After deployment, Vercel will show a live URL. Share it with me and I can help validate SEO + performance targets.

## Notes / Update these placeholders

Before going live, update clinic details in:

- `lib/site.ts` (phone, email, address, real doctor name, timings)
- Any images (optional) inside `lib/data.ts` and `lib/services.ts`

