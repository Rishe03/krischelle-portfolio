# Krischelle's Portfolio

Personal portfolio website of **Krischelle Ann Mernilo**, a BSIT student at Caraga State University.
Designed in Figma first, then built with Nuxt 3 and plain CSS.

**Live site:** https://krischelle-portfolio.vercel.app  <!-- TODO: replace with your real Vercel URL -->

## Features
- Sections: Home, About/Profile, Projects, Experience & Stack, Certifications, Recommendations, Contact
- Fully responsive: top navigation on desktop, fixed bottom tab bar on phones
- Light, dark, and system themes with a 3-way toggle (choice is remembered)
- Scroll-spy navigation that highlights the section you are reading
- Content lives in `data/` files and is rendered by reusable Vue components with props
- Hover, focus, and reduced-motion styles for accessibility

## Tech stack
| Area | Tools |
|---|---|
| Framework | Nuxt 3 (Vue 3) |
| Styling | Plain CSS: custom properties for theming, Flexbox, Grid, media queries |
| Theming | @nuxtjs/color-mode |
| Design | Figma |
| Hosting | Vercel |

## Project structure
```
assets/css/              tokens.css (light/dark colors), base.css, components.css,
                         layout.css, and one stylesheet per section
components/              AppHeader, BottomNav, ThemeToggle, AppFooter
components/sections/     one component per page section
components/ui/           ScallopBadge, GumDrop, SparkleStar
components/icons/        AppIcon (inline SVG icons)
composables/             useActiveSection (scroll-spy)
data/                    profile, projects, experience, certifications, recommendations
pages/index.vue          the home page
public/images/           photos and logos
```

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run preview    # preview the production build
```

## Deploy on Vercel
1. Push this repository to GitHub.
2. In Vercel choose **Add New → Project** and import the repo.
3. Keep the detected **Nuxt** preset and click **Deploy**.
4. Every push to `main` redeploys automatically.

## Editing the content
Change the text in the files inside `data/` and the page updates. Replace the pictures in
`public/images/` (see `public/images/README.md` for the file names).
