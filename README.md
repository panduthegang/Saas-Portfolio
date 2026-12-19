<div align="center">

# Harsh Rathod — Portfolio

*Shaping identities for those ready to rise above the noise.*

<p>
  <a href="https://harshrathod-portfolio.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-harshrathod--portfolio.vercel.app-004bb8?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://github.com/panduthegang/Saas-Portfolio">
    <img src="https://img.shields.io/badge/Source%20Code-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository" />
  </a>
</p>

<a href="https://harshrathod-portfolio.vercel.app/">
  <img src="public/assets/og-preview.jpg" alt="Harsh Rathod Portfolio Hero Preview" width="100%" />
</a>

<br />
<br />

<p>
  <img src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS%20v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/ESLint%2010-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint 10" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<p>
  A clean, responsive personal portfolio built with an editorial bento grid, <strong>Instrument Serif</strong> display typography, <strong>IBM Plex Mono</strong> UI labels, a warm alabaster paper palette (<code>#f4f3ef</code>), and vibrant cobalt blue (<code>#004bb8</code>) accents.
</p>

</div>

---

## Overview

This repository houses the portfolio site of **Harsh Rathod**, a Mumbai-based brand and product designer. It pairs restrained print-inspired editorial aesthetics with crisp responsive layout engineering, fast Vite builds, and full social-sharing metadata so links preview cleanly across X/Twitter, Facebook, LinkedIn, Slack, Discord, and WhatsApp.

## Features

- **Editorial Bento Hero**: Three-column showcase featuring the headline & primary CTA, cobalt duotone portrait card, featured **Orrisé** fragrance case study, capabilities list, live **Mumbai, IN** (`Asia/Kolkata`) clock, and availability indicator.
- **Split-Curtain Loading Screen**: Fast (~2.9s) opening transition using the hero's stippled background, **Instrument Serif** wordmark, cobalt progress seam, and reduced-motion support.
- **Sticky Navigation Bar**: Diagonal-striped pale-blue header with star-separated links and a touch-friendly mobile navigation menu.
- **Cobalt Footer**: Two-panel grid with oversized serif wordmark, 2×2 dashed social links, structured page navigation columns, and attribution bar.
- **SEO & Social Cards**: OpenGraph, Twitter/X `summary_large_image`, canonical URL, and Schema.org `Person` JSON-LD wired to `https://harshrathod-portfolio.vercel.app/assets/og-preview.jpg`.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + TypeScript 6 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Linting | ESLint 10 (flat config in `eslint.config.js`) |
| Typography | Google Fonts — `Instrument Serif` & `IBM Plex Mono` |
| Hosting | Vercel |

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
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Icons.tsx
│   │   └── LoadingScreen.tsx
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

## Getting Started

```bash
# Clone the repository
git clone https://github.com/panduthegang/Saas-Portfolio.git
cd Saas-Portfolio

# Install dependencies
npm install

# Start the local dev server (http://localhost:3000)
npm run dev
```

### Available Scripts

```bash
npm run dev       # Start Vite dev server on port 3000
npm run lint      # Run ESLint across the project
npm run build     # Type-check and build for production
npm run preview   # Preview the production build locally
```

## Deployment & Social Preview

Deployed on Vercel at **[harshrathod-portfolio.vercel.app](https://harshrathod-portfolio.vercel.app/)**. All OpenGraph, Twitter/X, canonical, and JSON-LD tags in `index.html` resolve to:

```text
https://harshrathod-portfolio.vercel.app/assets/og-preview.jpg
```

## Contact

- **Email**: [harshsrathod959@gmail.com](mailto:harshsrathod959@gmail.com)
- **GitHub**: [github.com/panduthegang/Saas-Portfolio](https://github.com/panduthegang/Saas-Portfolio)
- **Portfolio**: [harshrathod-portfolio.vercel.app](https://harshrathod-portfolio.vercel.app/)
- **Location**: Mumbai, India
