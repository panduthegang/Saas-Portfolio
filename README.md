# Harsh Rathod — Portfolio

![Harsh Rathod Portfolio Hero Preview](public/assets/og-preview.jpg)

A clean, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Designed with an editorial bento grid, **Instrument Serif** display typography, **IBM Plex Mono** UI labels, a warm alabaster paper palette (`#f4f3ef`), and vibrant cobalt blue (`#004bb8`) accents.

## Features

- **Responsive Editorial Hero**: Three-column bento showcase featuring a headline & CTA, duotone portrait card, featured **Orrisé** fragrance case study, capabilities list, live **Mumbai, IN** (`Asia/Kolkata`) clock, and availability indicator.
- **Sticky Navigation Bar**: Diagonal-striped pale-blue header with star-separated links and a touch-friendly mobile navigation menu.
- **Interactive Contact Dialog**: Built-in inquiry modal with inline form validation and confirmation state, accessible from the header, hero, and footer.
- **Cobalt Footer**: Two-panel grid with oversized serif wordmark, 2×2 dashed social links, structured page navigation columns, and attribution bar.
- **SEO & Social Sharing**: Full OpenGraph (Facebook / LinkedIn / WhatsApp), Twitter/X `summary_large_image` tags, canonical URL, and Schema.org `Person` JSON-LD using `public/assets/og-preview.jpg` (1440×756).

## Tech Stack

- **Framework**: React 19 + TypeScript 6
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Linting**: ESLint 10 (flat config in `eslint.config.js`)
- **Typography**: Google Fonts — `Instrument Serif` & `IBM Plex Mono`

## Project Structure

```text
├── public/
│   └── assets/
│       ├── harsh-portrait.jpg      # Center hero duotone portrait
│       ├── hero-stipple-bg.jpg     # Subtle halftone background texture
│       ├── og-preview.jpg          # 1440×756 JPG social card & README thumbnail
│       └── orrise-fragrance.jpg    # Featured Orrisé case study image
├── src/
│   ├── components/
│   │   ├── ContactModal.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   └── Icons.tsx
│   ├── utils/
│   │   └── time.ts                 # Live Mumbai IST clock formatter
│   ├── App.tsx
│   ├── index.css                   # Tailwind v4 entry & theme tokens
│   └── main.tsx
├── eslint.config.js
├── index.html                      # Fonts, SEO, OpenGraph & Twitter cards
├── package.json
└── vite.config.ts
```

## Scripts

```bash
npm install       # Install dependencies
npm run dev       # Start dev server on port 3000
npm run lint      # Run ESLint across the project
npm run build     # Type-check and build for production
npm run preview   # Preview the production build locally
```

## Social Preview & Deployment

The social preview image lives at `public/assets/og-preview.jpg` (1440×756 JPEG). If you deploy to a custom domain, update the `canonical`, `og:url`, `og:image`, `og:image:secure_url`, `twitter:url`, `twitter:image`, and JSON-LD URLs in `index.html` to match your live domain.

## Contact

- **Email**: [harshsrathod959@gmail.com](mailto:harshsrathod959@gmail.com)
- **Location**: Mumbai, India
