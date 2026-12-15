# MountainTop Fabricators

Industrial fabrication and customised precast mould manufacturing website for **MountainTop Fabricators** (Hosur, Tamil Nadu, India).

## Tech Stack

- **Framework:** Next.js 15 (App Router) & TypeScript
- **UI & Styling:** React 19, Tailwind CSS v4, Lucide React
- **3D & Animations:** Three.js, React Three Fiber, GSAP + ScrollTrigger, Motion, Lenis

## Project Structure

- `app/` — App Router pages (`/`, `/about`, `/categories`, `/categories/[slug]`, `/gallery`, `/contact`), `sitemap.ts`, `robots.ts`
- `components/` — Reusable UI, 3D scene, page transitions, gallery lightbox, WhatsApp button, and structured enquiry form
- `config/` — Central configuration for company info (`site.ts`), fabrication categories (`categories.ts`), gallery photos (`gallery.ts`), and SEO helpers (`seo.ts`)
- `public/images/` — Local optimised WebP photography and official company logo

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```
