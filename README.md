# Haad Sheikh — Portfolio

Personal portfolio for Haad Sheikh, a full-stack developer in Karachi.
Built with Next.js (App Router), React, Tailwind CSS, Lenis and React Icons.

## Pages

- `/` — intro, about summary, featured project, services, timeline, skills and contact banner
- `/about` — background, tools and resume link
- `/collection` — filterable project list
- `/collection/[slug]` — project detail write-ups
- `/contact` — direct contact details, contact form and FAQ

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

## Configuration

- Site URL, canonical URLs and metadata live in `src/app/layout.tsx` and each route's `page.tsx`.
- Contact form submissions use Web3Forms; set `NEXT_PUBLIC_WEB3FORMS_KEY` to override the default key in `src/components/ContactPageClient.tsx`.
- Fonts are Quicksand (body) and Syne (display), loaded through `next/font/google`.
- The site ships no animation or 3D libraries: motion is CSS-driven, with Lenis for smooth scrolling and a small IntersectionObserver reveal helper.
