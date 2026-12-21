# Kaltoum Elmounjid — Portfolio

A personal portfolio built with Next.js, TypeScript, and Tailwind CSS. It presents selected projects, technical skills, education, and interests in a responsive interface with light and dark themes.

## Features

- Filterable project cards with detailed case-study modals.
- Categorized technical stack, education, and craft sections.
- Responsive layout, persistent theme preference, and subtle interactions.
- Contact form that opens a prefilled email draft in the visitor's email app. The visitor must send the draft to deliver the message.

## Tech Stack

- Next.js 14 (App Router)
- React 18 and TypeScript
- Tailwind CSS
- Lucide React

## Getting Started

Requirements: Node.js 18.17 or later and npm.

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npx tsc --noEmit` | Check TypeScript types |

## Project Structure

```text
src/
  app/          App Router pages, layout, and global styles
  components/   Portfolio sections and reusable UI
  data/         Typed portfolio content
public/
  images/       Images used by the portfolio
```

Update project, stack, education, and craft content in `src/data/portfolio.ts`. Place images in `public/images/` and reference them from the data file with a path such as `/images/project.jpg`. Projects without an image use the built-in artwork fallback.
