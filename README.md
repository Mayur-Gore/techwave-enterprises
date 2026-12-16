# Techwave Enterprises — Static Website

Official static frontend website for **Techwave Enterprises** (*Powering Your Industry.*), built with React, Vite, Tailwind CSS, and React Router.

## Technology Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router** (`react-router-dom`)
- **Lucide React** (`lucide-react`)
- **Custom Motion System**: CSS transforms/opacity + `IntersectionObserver` (`useScrollReveal`) with full `prefers-reduced-motion` support

## Folder Structure

```text
public/
  _redirects          # Netlify SPA fallback rule
  favicon.ico         # Site favicon derived from original brand logo
  robots.txt
  sitemap.xml
src/
  assets/images/      # Original Techwave logo & brand-matched visuals
  components/
    contact/          # ContactSection.jsx
    layout/           # Navbar.jsx, Footer.jsx
    shared/           # Reveal.jsx, PrimaryButton.jsx, SecondaryButton.jsx,
                      # SectionHeading.jsx, ServiceCard.jsx, ClientCard.jsx, ProcessStep.jsx
  data/               # siteConfig.js, services.js, clients.js
  hooks/              # useScrollReveal.js, usePageMeta.js
  lib/                # animations.js
  pages/              # Home.jsx, Services.jsx, About.jsx, Clients.jsx
  styles/             # index.css
  App.jsx
  main.jsx
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Linting

```bash
npm run lint
npm run build
npm run preview
```

The production bundle is output to `dist/`.

## Route Configuration

- `/` — Home
- `/services` — Services (all 7 service categories with expandable rows)
- `/about` — About Us (banner, mission/vision/approach, capabilities, expertise, 5-step process)
- `/clients` — Our Clients (client showcase)

## Static Hosting Instructions

This is a **100% static frontend** with no backend server or database.

- **Vercel**: `vercel.json` is included with SPA rewrites and security headers. Connect the repository or run `vercel`.
- **Netlify**: `netlify.toml` and `public/_redirects` are included with SPA rewrites (`/* /index.html 200`) and security headers. Build command: `npm run build`, publish directory: `dist`.
- **Other static hosts**: Configure your host to serve `index.html` for unknown paths so direct navigation and page refreshes on `/services`, `/about`, and `/clients` resolve properly.

## Production URL Configuration

1. Set `VITE_SITE_URL` in your hosting environment (or local `.env` — see `.env.example`) to your production domain (e.g., `https://your-domain.com`) to enable `<link rel="canonical">` generation.
2. Update `public/sitemap.xml` `<loc>` entries with your full production URLs before publishing.

## Optional Third-Party Contact Form Setup

The website currently uses direct contact links (`tel:+918356058098`, `mailto:support@techwaveenterprises.com`, and `https://wa.me/918356058098`) so inquiries work reliably without a backend. If a web form is desired later, integrate a static-compatible form provider (such as Formspree or Web3Forms) using a public form endpoint and honest loading/success/error states.

## Known Limitations / Pre-Launch Checks

- **Client authorization**: Confirm formal authorization to display the three listed client organizations in `src/data/clients.js` before public launch.
- **Production domain**: `VITE_SITE_URL` and `public/sitemap.xml` are left unconfigured until the final production domain is assigned.
