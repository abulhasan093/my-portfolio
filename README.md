# Abul Hasan — Engineering Portfolio

A premium single-page portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons. Fully static, responsive, accessible, and SEO-ready.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Deploy (free)

**Vercel (recommended):** push this folder to a GitHub repository, then import it at https://vercel.com/new — zero configuration needed. You get a free `your-name.vercel.app` URL and can attach a custom domain later.

## Editing content

All text and image references live in **one file**: `data/portfolio.ts`.
Change wording, add a leadership role, or swap a photo there — no component code needs to be touched.

Images live in `public/images/`. To replace one, drop the new file in with the same name, or add a new file and update its entry (with its pixel width/height) in `data/portfolio.ts`.

## Structure

```
app/                  App Router: layout (fonts, SEO), page, global CSS
components/
  layout/             Navbar, Footer, ScrollProgress, BackToTop
  sections/           Hero, About, Research, Industrial, Skills,
                      Leadership, Outreach, Hobbies, Certificates, Contact
  ui/                 Reveal (scroll animation), SectionHeading, Lightbox
data/portfolio.ts     ALL content — single source of truth
public/images/        Optimized photos and certificates
```

## Notes

- Fonts (Inter, Manrope, JetBrains Mono) are self-hosted via Fontsource — no external font requests, faster and privacy-friendly.
- Certificate images use `object-contain` so documents are never cropped or distorted; click any to open the keyboard-navigable lightbox (arrow keys / Esc).
- Animations respect the user's reduced-motion system preference.
