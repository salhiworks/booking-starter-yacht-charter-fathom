# Private Yacht Charter Booking Website: "Fathom" Starter

A finished booking website for a sailing charter with one boat and one skipper, booked whole by one party, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Meridian & Wake**, a fictional private sailing charter in Newport, Rhode Island (America/New_York, USD, en-US).

A sailing website seen from above: one small white boat on a lot of dark water. The page then reads like the things a sailor looks at. A drawn chart with three courses the visitor can sail, the boat from the side with six notes, prices for the whole boat, today's sunset and when to cast off for it, a packing list written on the planks of the deck, and what happens in no wind, good wind and too much wind.

- **First screen**: a photograph from straight above, the headline across the water and its last words beside the boat. The dock's position and today's sunset are worked out, not typed.
- **The chart**: three courses on an invented chart. Choose one and the boat sails it, with her sails set for the wind on every leg; a slider moves her by hand. Each course shows its real length and price, and books itself.
- **The boat**: her side view as wide as the screen, with six notes on thin lines, or numbered on phones.
- **Prices**: every sail in large letters with its price for the whole boat.
- **Sunset**: the time it sets today, and a small timetable of when to cast off on five coming Saturdays.
- **What to bring**: written on the deck, one line to a plank.
- **The weather call**: three seas from above, and what you do in each.
- **Online booking**: One booking is one private trip for one party of up to six on one boat. A day and time, contact details, an optional note and an emailed 6-digit code; requests wait for the owner to confirm them.
- **The owner dashboard** at `/admin/`: sails, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Deep navy, chalk and one warm sand. Julius Sans One in wide thin capitals at very large sizes, Reddit Sans for reading. Photographs of one boat and its water, most of them from straight above, in low sun.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page makes no claim about safety, insurance, licences or the skipper's experience. If your area requires you to show a captain's licence, a passenger limit or insurance details, add them in your own words.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| Harbor Loop | 90 min | 30 min | $320 |
| Quiet Morning Sail | 120 min | 30 min | $420 |
| Sunset Sail | 150 min | 30 min | $540 |
| Afternoon Under Sail | 180 min | 30 min | $590 |
| The Long Reach | 360 min | 60 min | $1,150 |

Hours: Tuesday 08:00–21:00 · Wednesday 08:00–21:00 · Thursday 08:00–21:00 · Friday 08:00–21:00 · Saturday 07:00–21:00 · Sunday 07:00–21:00. Times every 30 minutes, 24 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5435
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
