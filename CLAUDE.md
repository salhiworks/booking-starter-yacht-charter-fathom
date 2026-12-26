# Private Yacht Charter "Fathom" Starter: project rules

A one-page booking website, shipped as **Meridian & Wake**, a fictional private sailing charter in Newport, Rhode Island (America/New_York, USD, en-US), for the owner to make their own. Its identity lives in `src/site.config.ts`; `CUSTOMIZE.md` is the prompt that personalizes it. Built around **@profitstudio/booking-engine** **2.0.1** (pinned; lock in `booking-engine.lock.json`). The engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md`: the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md`: the full contract. It wins on technical points.
- `DESIGN.md`: the visual system. `PHOTOS.md`: where the pictures come from and their terms.

## The Live Demo layer: leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace: edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser: the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received: we'll check the calendar and confirm the time shortly.",
  confirmed → "… is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'`: never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Prices are formatted by the engine in `business.currency` / `business.locale` (through `src/lib/services.ts`).
  Never hard-code a currency symbol or a locale. A newly connected database starts at USD / en-US.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What a booking is here, and what the engine does not do

**One booking is one private trip for one party of up to six on one boat.** It is a request until the owner confirms it (`autoConfirm: false` in the preset); the owner may switch to instant confirmation in the dashboard, and every sentence on the page follows the setting.

- The page makes no claim about safety, insurance, licences or the skipper's experience. If your area requires you to show a captain's licence, a passenger limit or insurance details, add them in your own words.
- The chart is drawn for this page and its places are invented. It says “Not for navigation” in sight, and so must yours.
- Six guests, forty feet and the toilet on board are this demo's facts. Change them to your own boat before you publish.
- The sunset times are calculated for the position in the Website tab. They are a good guide for planning, not an official table.
- Every price is for the whole boat and is paid at the dock. The page never suggests paying online.
- A booking is a request until you confirm it, and the page says so on the first screen.

Never fake a feature the engine does not have. A new booking feature needs a new engine version, never custom database code or browser-side logic:

- single places on a shared trip
- two boats, or a choice of boat or skipper
- paying or leaving a deposit online
- a price for each guest: the number of guests is asked for in the message
- signed waivers or passenger lists
- live weather, wind or tide
- sails that can only be booked at certain hours: every sail is offered at every free time, so the page says when to start the Sunset Sail
- opening hours that change with the season on their own: change them on the Hours page
- online payments, deposits, invoices or gift cards
- client accounts, uploads, text messages or automatic reminders beyond the engine's own emails
- recurring bookings and packages

**Personal details.** The form asks for a name, an email, a phone number (required) and an optional note. Never add a field for sensitive details, card numbers or uploads.

## Where things live

| What | Where |
|---|---|
| Engine instance | `src/lib/engine.ts` |
| Sample services, hours, policies (also the dashboard's starter set) | `src/lib/preset.ts` |
| What the owner can edit | `src/content/site.ts` (sections: Brand, First screen, The chart, The boat, Sails and prices, Sunset, What to bring, The weather call, Questions, Booking, The dock, Footer, Search engines) |
| The booking window's words, service groups and shape | `src/content/words.ts` |
| Content store, brand colour → CSS variables, its readable tones | `src/lib/content.ts`, `src/lib/accent.ts`, `src/content/palette.ts` |
| Prices, lengths, "Good for:", grouping by name | `src/lib/services.ts` |
| Design tokens (page and booking window) | `src/styles/tokens.css` |
| Page styles / booking styles | `src/styles/base.css`, `site.css` / `booking.css` (it owns `.sheet .rail .parts .part .pick .time .summary .step-title .button .link-button .icon-button .field .notice .done`; the page uses other names) |
| Header: the name, the section links, Book, and the phone menu | `src/components/Header.tsx` |
| First screen: the photograph laid out so the boat's place is known, the headline, position and sunset (`src/lib/sun.ts`) | `src/components/Hero.tsx` (`#top`) |
| The chart in use: choice, boat, slider, sights and Book. `Chart.tsx` draws the parts that never change, `src/lib/chart.ts` holds the geometry | `src/components/Courses.tsx` (`#courses`) |
| The boat from the side with six notes | `src/components/Boat.tsx` (`#boat`) |
| Every sail with its length and price | `src/components/Services.tsx` (`#services`) |
| Today's sunset and when to cast off | `src/components/Sunset.tsx` (`#sunset`) |
| What to bring, on the planks of the deck | `src/components/Aboard.tsx` (`#aboard`) |
| No wind, good wind, too much wind | `src/components/Weather.tsx` (`#weather`) |
| Six short questions | `src/components/Questions.tsx` (`#questions`) |
| The booking section; the window opens over it | `src/components/Book.tsx` (`#book`) |
| The dock: finding you, contact and sailing hours | `src/components/Visit.tsx` (`#visit`) |
| Footer: links, the name across the page, Owner login | `src/components/Footer.tsx` |
| Booking window (a modal `<dialog>` at `#book`; Back, Esc and ✕ close it) | `src/App.tsx`, `src/components/booking/` |
| Pictures and their variants | `public/photos/`, `src/content/photoVariants.ts` |
| Content baked into `index.html` at build | `vite.config.ts` |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved `src`/`alt`. Never rename or reuse a field id on a live site: add a new id. `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Services, prices, lengths, hours, address, phone and email are not content:** they come from the engine. Never hard-code one in copy or a component, nor a currency symbol or locale.
- **Every Book button** calls `startBooking()` (App): it opens the window, or, while online booking is off, unconfigured or failing, leads to the `#book` section and its contact details.
- **Pictures:** the bundled ones are AI-made illustrations (`PHOTOS.md`). The footer says so for as long as one of them is still shown (`src/components/parts/Disclosure.tsx`): keep that line. Never present one as the real business, its people or its work.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the `prefers-reduced-motion` path, every text and background pair at 4.5:1. The brand colour is owner-editable: use `--accent` with `--on-accent`, and `--accent-ink` / `--accent-light` for small text.
- Never put `rotate`, `translate` or `scale` in the same CSS rule as `transform`: the minifier drops the first.
- The public site stays one page (sections + booking window); no client-side path routes.

### This design

- One boat in every picture. If you replace one photograph of the boat, replace them all.
- The courses must be sailable. The wind on the chart is southwest, so no leg may point between south and west. Change `WIND_FROM` and the courses together.
- The words beside the boat, the notes' lines and the closing picture's text depend on where the boat is in this site's own photographs. With your own picture they fall back to a plain layout by themselves.
- `--plank` sets the deck and the list. Change that one value, never the picture's height or the line height alone.
- Sand means “choose this”. Do not use it as decoration.
- Square corners, no icons, no labels above headings, no shadows except under the rope.

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5435
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
npm run lint
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11, only with the owner's go-ahead.
