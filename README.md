# Yam Cha — Yum Cha District website

Website for **Yum Cha District** (ইয়াম চা ডিস্ট্রিক্ট), the Pan-Asian dim sum house in Gulshan and Dhanmondi, Dhaka.

Built with **Next.js (App Router)** and **Framer Motion**.

## Getting started

```bash
npm install
cp .env.example .env.local   # email settings for table bookings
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
public/brand/        Logo files
public/images/       Dish + interior photography
```

## Table bookings

Guests request a table at `/book` (also on the home page): branch, date, time, number of guests,
name and phone or email. Each request is emailed to the restaurant (`BOOKING_EMAIL_TO`), and the guest
gets a copy if they gave an email. Set the `SMTP_*` values in `.env.local` — with Gmail, use an
[App password](https://myaccount.google.com/apppasswords). Without SMTP set up, requests are printed
to the terminal in development.

Opening hours and the last seating time are in `lib/site.js` and `lib/booking.js`.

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
- [x] Part 6 — Table booking form
- [ ] Part 7 — Polish, SEO, performance, deploy
