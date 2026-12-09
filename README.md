# Yam Cha — Yum Cha District website

Website for **Yum Cha District** (ইয়াম চা ডিস্ট্রিক্ট), the Pan-Asian dim sum house in Gulshan and Dhanmondi, Dhaka.

Built with **Next.js (App Router)**, **MongoDB (Mongoose)** and **Framer Motion**.

## Getting started

```bash
npm install
cp .env.example .env.local   # add MONGODB_URI and AUTH_SECRET
npm run dev
```

`AUTH_SECRET` signs the login cookie. Generate one with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Open http://localhost:3000.

## Project structure

```
app/                 Routes (App Router)
  layout.js          Fonts, navbar, footer, intro splash
  globals.css        Design tokens + shared styles
  page.js            Home
  styleguide/        Internal design-system preview (/styleguide)
components/          Navbar, Footer, Ticker, IntroSplash, Wordmark
data/menu.js         Menu seed data (categories + dishes, BDT incl. VAT)
lib/site.js          Business info: branches, hours, contact, nav
lib/db.js            Cached MongoDB connection
public/brand/        Logo files
public/images/       Dish + interior photography
```

## Brand assets

- Put the official logo at `public/brand/logo.svg` (or `.png`).
- Dish photos are listed in `data/dish-images.js`. Run `npm run images` once to download them all into
  `public/images/dishes/` (the file is updated to use the local copies). Commit the images after that.
- To change a photo, replace `public/images/dishes/<slug>.jpg`. Dishes without a photo fall back to an illustration.

## Roadmap

- [x] Part 1 — Setup, design system, intro splash, navbar, footer
- [x] Part 2 — Home page sections (hero, signatures, about, locations)
- [x] Part 3 — Menu (flip-book menu + full filterable menu)
- [x] Part 4 — "Set your table" plate builder
- [x] Part 5 — Brands & news
- [x] Part 6 — Customer accounts & profile
- [ ] Part 7 — Admin dashboard (menu, branches, hours, news)
- [ ] Part 8 — Polish, SEO, performance, deploy
