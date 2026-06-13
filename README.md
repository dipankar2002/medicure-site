# Medicure Site

Medicure Site is a responsive Next.js storefront for a medical shop and pharmacy. The layout is designed around the shop poster colors, using a blue and green theme throughout the navigation, hero section, service cards, offers, contact area, and footer.

## Features

- Mobile-first layout with tablet and desktop breakpoints
- Sticky navigation with mobile menu
- Prominent hero section with service highlights and CTAs
- Services, offers, trust signals, and contact map sections
- Floating WhatsApp action button
- Tailwind CSS styling with custom animations and responsive utilities

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS v4
- Lucide React icons

## Project Structure

- `app/page.tsx` - Home page composition
- `app/layout.tsx` - Root layout and metadata
- `app/globals.css` - Global styling, theme variables, and animations
- `components/` - Page sections and shared UI pieces
- `components/ui/` - Reusable UI primitives
- `public/` - Static assets such as the logo

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Notes

- Keep the blue and green palette when adding new sections or UI elements.
- The site is already optimized for mobile and tablet layouts, so new content should follow the same responsive spacing and typography patterns.
