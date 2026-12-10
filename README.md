# The Wound Heal — website

Website for [thewoundheal.in](https://www.thewoundheal.in): wound care, home nursing and physiotherapy at home in Pune.
Built with React + Vite.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install      # first time only
npm run dev      # opens a live preview at http://localhost:5173
```

```bash
npm run build    # makes the final website in the dist/ folder
npm run preview  # previews the built site
```

## Where to change things

| To change… | Edit |
|---|---|
| Owner, phone number, fee, services, team, FAQ, areas, steps | `src/data/site.js` (most edits happen here) |
| The order of sections on the home page | `src/pages/HomePage.jsx` |
| One section's layout or wording | its file in `src/components/` |
| Colours, spacing, fonts, mobile layout | `src/styles/global.css` |
| Page title, Google search description, Google Analytics | `index.html` |
| Privacy policy text | `src/pages/PrivacyPolicyPage.jsx` |
| Logo, `sitemap.xml` | `public/` (copied to the site as-is) |

## Project layout

```
index.html                  Home page shell (SEO tags, analytics)
privacy-policy.html         Privacy page shell
public/                     Logo, sitemap
src/
  main.jsx                  Starts the home page
  privacy.jsx               Starts the privacy page
  data/site.js              All content and contact details
  pages/                    HomePage, PrivacyPolicyPage
  components/               TopBar, Header, Hero, TrustStrip, Services, HowItWorks,
                            BedSoreCare, Team, OurPromise, ServiceAreas, Faq,
                            Booking, Footer, FloatingActions, SectionHead, Icon
  hooks/useReveal.js        Fade-in on scroll
  styles/global.css         All styles, including responsive rules
```

## SEO

- `npm run build` pre-renders every page to plain HTML (`scripts/prerender.mjs`), so Google, Bing and
  WhatsApp link previews see the full content without running JavaScript.
- Structured data (schema.org: business, Dr. Kharpude, services, FAQ, breadcrumbs) and `sitemap.xml`
  are generated from `src/data/site.js` at build time. Change the data there and they stay in sync.
- Page titles and descriptions live in `index.html` and `privacy-policy.html`.
- `public/robots.txt`, `public/site.webmanifest`, icons (`favicon-*.png`, `apple-touch-icon.png`,
  `icon-*.png`), the share image (`og-image.png`) and the 404 page (`404.html`) are in `public/`.
- After the domain is live: add `https://www.thewoundheal.in` to Google Search Console and submit
  `https://www.thewoundheal.in/sitemap.xml`; create a Google Business Profile for The Wound Heal.

## Publishing (Vercel)

The site is hosted on Vercel (project `thewoundheal`), connected to the GitHub repo `deven065/thewoundheal`.
Every push to `main` builds and publishes the site automatically. No other steps are needed.

- Live: https://thewoundheal.vercel.app
- Custom domain: `www.thewoundheal.in` (the bare `thewoundheal.in` redirects to it)
- Dashboard: https://vercel.com/devens-projects-616976bd/thewoundheal

DNS records for the custom domain (set at the domain registrar):

| Type | Name | Value |
|---|---|---|
| A | `@` | `216.198.79.1` |
| CNAME | `www` | `b15d34202e842ff2.vercel-dns-017.com` |
