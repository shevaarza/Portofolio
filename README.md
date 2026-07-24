# Sheva Arzadina — Portfolio

A modern, responsive personal portfolio built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**, styled around a soft sky/cloud color palette.

## ✨ Features

- Soft light-blue "sky & cloud" design system with a recurring horizon-wave divider between sections
- Animated drifting cloud background + fade-in / hover micro-interactions
- Dark mode toggle (persisted to `localStorage`, respects system preference on first load)
- Scroll progress indicator, page loader, and scroll-reveal animations
- Fully responsive: mobile, tablet, desktop
- SEO-ready: metadata, Open Graph/Twitter cards, `robots.ts`, `sitemap.ts`, SVG favicon
- Accessible: visible keyboard focus states, `prefers-reduced-motion` support
- Sections: Hero, About, Skills, Projects, Experience, Education, Contact

## 🗂️ Project Structure

```
app/
  layout.tsx        Root layout, fonts, metadata
  page.tsx           Assembles all sections
  globals.css        Tailwind + base styles
  icon.svg            Favicon (auto-detected by Next.js)
  robots.ts / sitemap.ts
components/
  Navbar.tsx, Hero.tsx, About.tsx, Skills.tsx, Projects.tsx,
  Experience.tsx, Education.tsx, Contact.tsx, Footer.tsx,
  CloudBackground.tsx, HorizonDivider.tsx, Reveal.tsx,
  ScrollProgress.tsx, PageLoader.tsx, ThemeToggle.tsx
lib/
  data.ts             All personal content lives here — edit this file to update text
```

## ✏️ Editing your content

Almost everything you'd want to change (name, tagline, bio, skills, projects, experience, education, contact links) lives in **`lib/data.ts`**. Edit that one file and it flows through the whole site.

## 🚀 Getting started locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## ☁️ Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no extra configuration needed. Click **Deploy**.
4. (Optional) Once deployed, update the `siteUrl` value in `app/layout.tsx` and the URLs in `app/robots.ts` / `app/sitemap.ts` to match your real Vercel/custom domain.

Alternatively, with the [Vercel CLI](https://vercel.com/docs/cli):

```bash
npm i -g vercel
vercel
```

## 🛠️ Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) for icons

## 📄 License

Free to use and adapt for your own portfolio.
