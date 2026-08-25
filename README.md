# Horizon Boys Hostel — Website

A modern, responsive marketing website for Horizon Boys Hostel (Model Town, Lahore), built with React, Vite, and Tailwind CSS v4. WhatsApp is used as the primary conversion channel throughout — for bookings, room inquiries, meal-plan inquiries, and general contact.

## Tech Stack

- **React 19** + **Vite** — fast dev server and build tooling
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — utility-first styling, design tokens in `src/index.css`
- **Framer Motion** — scroll-reveal and micro-interactions
- **React Hook Form** — booking and quick-message form validation
- **lucide-react** — icon set

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Folder Structure

```
src/
  components/      # All UI sections and reusable pieces (Navbar, Hero, Rooms, Booking, etc.)
  data/            # Content as data: siteConfig.js, rooms.js, facilities.js, meals.js, gallery.js
  utils/           # whatsapp.js (wa.me link builders, phone validation) and validation.js
  App.jsx          # Assembles all sections into the page
  main.jsx         # React entry point
  index.css        # Tailwind import + design tokens (colors, radii, shadows, spacing)
public/
  images/          # hero, rooms, gallery images (see note below)
```

## Editing Content

Almost everything a site owner would need to change lives in `src/data/`:

- **`siteConfig.js`** — brand name, WhatsApp number, phone, email, social links, address, bank/payment details, stats.
- **`rooms.js`** — room types, features, badges.
- **`meals.js`** — mess/meal plans.
- **`facilities.js`** — the amenities grid (icon name references a `lucide-react` icon).
- **`gallery.js`** — gallery image list (path, alt text, title, category).

Changing the WhatsApp number in one place (`siteConfig.contact.whatsappNumber`) updates every WhatsApp button, floating button, and form submission across the site.

## Placeholder Images

This build ships with **generated SVG placeholder images** (clearly labeled "Placeholder image — replace with real photo") in `public/images/hero`, `public/images/rooms`, and `public/images/gallery`, since real photography wasn't available at build time. To go live:

1. Add real photos to the same folders, keeping the same filenames (or update the paths in `src/data/gallery.js` and the room image map in `src/components/Rooms.jsx`).
2. Recommended sizes: hero ~1200×1400px (portrait), room/gallery images ~900×700px (4:3-ish), all optimized as JPG/WEBP.

## WhatsApp Integration

All CTAs (Book Now, room "Ask Price", meal "Ask Menu & Price", floating button, booking form, quick message form) open `wa.me` links with a pre-filled message via `src/utils/whatsapp.js`. If a browser blocks the popup, the UI falls back to showing the WhatsApp number directly with a manual link.

## Accessibility

- Semantic landmarks, skip-friendly heading structure, `aria-label`s on icon-only buttons.
- Lightbox gallery is keyboard-navigable (Esc to close, arrow keys to navigate) and traps initial focus.
- Form fields have associated labels, `aria-invalid`, and `aria-describedby` error linking.
- Respects `prefers-reduced-motion`.

## Deployment

The `npm run build` command outputs a static site to `dist/`. This can be deployed to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.) with no server-side requirements.
