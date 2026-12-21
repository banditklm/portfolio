# Kaltoum Elmounjid — Portfolio (Next.js)

Converted from the static HTML portfolio (`source.html`) to a modular **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Lucide React** project.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Deploy

```bash
npm run build
npm run start
```

This repository includes `vercel.json` configured for Next.js on Vercel (no rewrite to `source.html` needed).

## Project Structure

- `src/app/layout.tsx` — Root metadata, `Inter` font via `next/font/google`, and zero-FOUC theme initialization script.
- `src/app/globals.css` — Light/dark CSS custom properties and custom utility classes (`.blush-grid`, `.portrait-frame`, `.docker-art`, `.raycast-art`, `.badgehub-art`, etc.).
- `src/app/page.tsx` — Home route entry point.
- `src/data/portfolio.ts` — Typed project catalog, stack matrix, education entries, palette swatches, and craft cards.
- `src/components/` — Modular React components (`PortfolioClient`, `Navbar`, `Hero`, `ProjectsSection`, `ProjectModal`, `StackSection`, `JourneySection`, `AboutSection`, `ContactSection`, `Footer`, `Toast`).
- `public/images/` — Extracted images (`portrait.jpg`, `resto-inventory.jpg`, `agentic-ai.jpg`).

## Missing Source Asset

The `ft_transcendence` entry originally referenced `./socialStitch.png`, which was not included in the uploaded files. The component renders a styled fallback artwork card automatically when missing. To display the real image, place your file at:

```text
public/images/socialStitch.png
```
