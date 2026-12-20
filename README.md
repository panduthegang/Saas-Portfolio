<div align="center">

<img src="public/favicon.svg" alt="Harsh Rathod logo mark" width="64" height="64" />

# Harsh Rathod — Portfolio

*Software Developer & UI/UX Designer based in Mumbai, IN — shaping interfaces, backend systems, and products built to ship.*

<p>
  <a href="https://harshrathod-portfolio.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Site-harshrathod--portfolio.vercel.app-004bb8?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Site" />
  </a>
  <a href="https://github.com/panduthegang/Saas-Portfolio">
    <img src="https://img.shields.io/badge/Source%20Code-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository" />
  </a>
</p>

<a href="https://harshrathod-portfolio.vercel.app/">
  <img src="public/assets/og-preview.jpg" alt="Harsh Rathod Portfolio Preview" width="100%" />
</a>

<br />
<br />

<p>
  <img src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React%20Router%207-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 7" />
  <img src="https://img.shields.io/badge/Framer%20Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS%20v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<p>
  An editorial, responsive personal portfolio built with <strong>Instrument Serif</strong> display type, <strong>IBM Plex Mono</strong> UI labels, warm alabaster paper (<code>#f4f3ef</code>), cobalt blue (<code>#004bb8</code>), burnt signal orange (<code>#d9441a</code>), and deep forest emerald (<code>#0b3d24</code>) accents.
</p>

</div>

---

## Featured Projects

| Project | Year | Focus | Live Link |
| --- | --- | --- | --- |
| **Verifai** | 2025 | Multilingual AI news verification · 1st at Code The Cloud & 1st Runner Up at SuPrathon 2K25 | [verifai-by-house-stark.vercel.app](https://verifai-by-house-stark.vercel.app/) |
| **Prompt Vault** | 2026 | Prompt, `skill.md` & link organizer with Supabase Realtime snapshots | [prompt-vault.in](https://www.prompt-vault.in/) |
| **Coding Hustlers** | 2025 | AI-powered interview & skill assessment platform | [coding-hustlers.vercel.app](https://coding-hustlers.vercel.app/) |

## Sections & Features

- **Editorial Bento Hero**: Three-column layout featuring the main headline & CTA, cobalt duotone portrait card, featured **Prompt Vault** showcase linking directly to the live app, capabilities strip, live **Mumbai, IN** (`Asia/Kolkata`) clock, and availability indicator.
- **Case Studies (`#case-study`)**: Placed immediately after the hero with brand-harmonized cards (**Verifai** in deep cobalt, **Prompt Vault** in deep forest emerald honoring its `#F1F78C` / `#1ECC62` palette, **Coding Hustlers** in burnt signal orange), custom product visuals, shimmer image loading skeletons, and direct live links.
- **About Section (`#about`) & Dedicated `/about` Page**: Homepage section with a scroll-scrubbed, word-by-word ink reveal animation (`useScroll` + `useTransform`) and reduced-motion support, linking via React Router (`BrowserRouter`) to a full `/about` page covering experience at **Esamyak Software Pvt. Ltd.**, categorized technical stack, live key projects, education, hackathon achievements, certifications, and a viewable resume PDF.
- **Statistics (`#statistics`)**: Five-bar graduated ice-to-cobalt stack highlighting `05` client projects delivered, `1+` year of experience, and `2×` national hackathon podium finishes.
- **Services (`#services`)**: Framer Motion stacked accordion for Web Design, App Design, Brand Identity Design, and Development with desktop hover-intent debounce and bespoke cobalt-themed imagery.
- **Insights & Wins (`#blogs`)**: Hackathon wins with certificate previews, glare shimmer loading, a neutral frosted-glass certificate lightbox, and direct LinkedIn build-story links.
- **Split-Curtain Loader, Sticky Header & Cobalt Footer**: Smooth scroll-locked intro screen, diagonal-striped sticky navigation bar with cross-route hash scrolling, responsive mobile drawer, and full-bleed cobalt footer with verified social links.
- **SEO, Favicon & Social Metadata**: Cobalt `HR` monogram logo (`public/favicon.svg`), `apple-touch-icon`, OpenGraph, Twitter/X `summary_large_image`, canonical URL, Schema.org `Person` JSON-LD, and `vercel.json` SPA rewrites for direct `/about` visits.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + TypeScript 6 |
| Routing | React Router 7 (`BrowserRouter`) |
| Animation | Framer Motion 15 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Linting | ESLint 10 (`eslint.config.js`) |
| Typography | Google Fonts — `Instrument Serif` & `IBM Plex Mono` |
| Hosting | Vercel (`vercel.json` SPA fallback) |

## Project Structure

```text
├── public/
│   ├── favicon.svg                      # Cobalt HR monogram favicon & metadata logo
│   └── assets/
│       ├── harsh-portrait.jpg           # Hero & /about portrait
│       ├── hero-stipple-bg.jpg          # Halftone paper background texture
│       ├── Harsh-CCD.jpg                # GDG Cloud Mumbai 1st Place certificate
│       ├── Harsh-Suprathon.png          # SuPrathon 2K25 1st Runner Up certificate
│       ├── Harsh-Rathod-Resume.pdf      # Viewable resume PDF (linked from /about)
│       ├── og-preview.jpg               # OpenGraph & Twitter/X social card
│       ├── service-web-design.jpg       # Services accordion imagery
│       ├── service-app-design.jpg
│       ├── service-brand-identity.jpg
│       └── service-development.jpg
├── src/
│   ├── assets/images/                   # ES-imported case study showcase visuals
│   ├── components/
│   │   ├── AboutSection.tsx             # Scroll-scrubbed statement & /about CTA
│   │   ├── CaseStudiesSection.tsx       # Verifai, Prompt Vault & Coding Hustlers cards
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Icons.tsx
│   │   ├── InsightsSection.tsx          # Certificates & frosted-glass lightbox
│   │   ├── LoadingScreen.tsx
│   │   ├── ServicesSection.tsx          # Smooth hover/click stacked accordion
│   │   └── StatisticsSection.tsx        # Graduated 5-bar cobalt metrics stack
│   ├── data/
│   │   ├── about.ts                     # Experience, stack, projects, education & certs
│   │   ├── insights.ts                  # Hackathon certificates & LinkedIn links
│   │   ├── projects.ts                  # Case study metadata, colors & live URLs
│   │   ├── services.ts                  # Service accordion copy & image paths
│   │   └── statistics.ts                # Portfolio metrics & contrast tiers
│   ├── pages/
│   │   ├── AboutPage.tsx                # Dedicated /about route
│   │   └── HomePage.tsx                 # Main landing page route
│   ├── utils/
│   │   └── time.ts                      # Live Mumbai IST clock formatter
│   ├── App.tsx                          # Routes & ScrollManager
│   ├── index.css                        # Tailwind v4 tokens, textures & shimmer
│   └── main.tsx                         # BrowserRouter root
├── index.html                           # Fonts, favicon, SEO, OG, Twitter & JSON-LD
├── metadata.json                        # App metadata
├── vercel.json                          # SPA fallback rewrite for client routes
├── eslint.config.js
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

Deployed on Vercel at **[harshrathod-portfolio.vercel.app](https://harshrathod-portfolio.vercel.app/)** with `vercel.json` rewriting deep links (such as `/about`) to `index.html`. All OpenGraph, Twitter/X, canonical, logo, and JSON-LD metadata in `index.html` point to the live domain.

## Contact

- **Email**: [harshsrathod959@gmail.com](mailto:harshsrathod959@gmail.com)
- **LinkedIn**: [linkedin.com/in/harsh-rathod-2591b0292](https://www.linkedin.com/in/harsh-rathod-2591b0292/)
- **GitHub**: [github.com/panduthegang](https://github.com/panduthegang)
- **Instagram**: [instagram.com/harsh_rathod_303](https://www.instagram.com/harsh_rathod_303/)
- **Dribbble**: [dribbble.com/harshsrathod959](https://dribbble.com/harshsrathod959)
- **Portfolio**: [harshrathod-portfolio.vercel.app](https://harshrathod-portfolio.vercel.app/)
- **Location**: Mumbai, India
