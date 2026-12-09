# Yam Cha — Yum Cha District website

Website for **Yum Cha District** (ইয়াম চা ডিস্ট্রিক্ট), the Pan-Asian dim sum house in Gulshan and Dhanmondi, Dhaka.

Built with **Next.js (App Router)**, **MongoDB (Mongoose)** and **Framer Motion**.

## Getting started

```bash
npm install
cp .env.example .env.local   # add your MongoDB connection string
npm run dev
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
- Dish photos go in `public/images/dishes/` named after the dish slug, e.g. `hargao.jpg`, `wonton-in-chili-oil.jpg`.

## Roadmap

- [x] Part 1 — Setup, design system, intro splash, navbar, footer
- [x] Part 2 — Home page sections (hero, signatures, about, locations)
- [ ] Part 3 — Menu (flip-book menu + full filterable menu)
- [ ] Part 4 — "Set your table" plate builder
- [ ] Part 5 — Brands & news
- [ ] Part 6 — Customer accounts & profile
- [ ] Part 7 — Admin dashboard (menu, branches, hours, news)
- [ ] Part 8 — Polish, SEO, performance, deploy
