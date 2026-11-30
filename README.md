# Event Space

> Tour and experience booking platform with a public catalog, Stripe-based payments, and an admin console for operators.

Event Space is a monorepo built around a Next.js frontend, a NestJS API, Prisma, PostgreSQL, Redis, and a shared package for schemas and types. The current version covers the full operator workflow: publishing events, running promotional banners, managing bookings and date changes, collecting and moderating reviews, handling payments and refunds, seeing where customers come from, and giving operators a live admin console.

---

## What is implemented now

### Public experience
- Event catalog with search, filters (price, dates, guest count, difficulty), and infinite-scroll pagination
- Search suggestions while typing, recommended queries, and a per-user search history that can be cleared entry by entry
- Every page in Armenian, Russian and English, with letters in the customer's language
- Category landing pages, "About", terms and privacy policy pages
- Event detail pages with media, pricing, duration, location, and cancellation policy
- A YouTube video of the tour as the first slide of its gallery, in every skin
- Sharing a tour: the system sheet on a phone, a dialog with messengers and a copy button on a computer
- Occurrence-based scheduling: each event can have several dates, each with its own capacity
- Per-date discounts: an occurrence can carry a percent off the event's base price (up to 100%, i.e. a free booking), shown as a struck-through price and badge everywhere the price appears
- Guest-count filtering so public listings only show events that can fit the requested group size
- Booking flow with quantity selection, capacity locking, and conflict handling for sold-out slots
- Stripe checkout and payment confirmation flow, including webhook fallback reconciliation; a 100%-discounted booking confirms without touching Stripe at all
- Changing the quantity on a confirmed booking (top-up charge or partial refund, by the cancellation policy or in full)
- Self-service cancellation with a refund estimate shown before confirming. The refund follows the event's cancellation rules (a percentage by hours before the tour), the Stripe fee is withheld from it, and anyone whose tour was moved can walk away with a full refund, fee included, until the window the admin set closes
- Promo codes: the customer enters a code in the booking form and sees the price recalculated before paying; the server has the final word and uses whichever is better, the code or the tour's own discount
- Booking without an account: a guest gives a name, an email (typed twice, with a hint for slips like `gmial.com`) and a phone, pays through Stripe and lands on a booking page behind a signed link that is also in the confirmation email. The link works without signing in: the check-in QR, cancellation with a refund estimate, changing the number of guests, accepting a moved date and leaving a review. Registering later with the same email picks the guest bookings up; an email that belongs to a confirmed account is refused, so nobody can book under someone else's name. The form tells the guest why the email matters and suggests an account first
- A home-page banner carousel the admin curates, with per-locale images and optional link to an event
- Favorites list
- Per-brand sites: the brand (name, colours, logo, contacts, "About" texts, language texts and **skin**) is resolved from the request host, so one codebase serves a separate-looking site per customer; see [Brands and skins](#brands-and-skins)
- Eight interchangeable site skins (`classic`, `minimal`, `listing`, `soft`, `market`, `drawer`, `capsule`, `ridge`) that change the layout and not just the colours: header, event cards, catalog grid, banner, event page, booking panel, profile, modals, footer and navigation. `drawer` moves the account, company pages, contacts and language into a side menu in the header's corner; `capsule` has a light theme only
- Catalog loads in steps of whole rows (three rows on desktop, six cards on a phone, whatever the column count of the skin) with infinite scroll
- Company contacts (Instagram, phone, email, map) shown as a list of direct links, a header tile or a side menu depending on the skin
- The check-in QR of a booking can be downloaded as an image from the booking window
- Reviews: star rating plus optional text and up to three photos, open only in the eligible window after the tour ends, editable for 48 hours; the author's own review is pinned at the top of the event page (with a "pending moderation" notice while it waits), review invitations are emailed automatically, and a signed link lets a guest (booked by an admin or on the site) leave a review without an account
- User dashboard with bookings, booking history, and favorites, both using keyset pagination with infinite scroll
- Changing your own email address (code sent to the new address, notice sent to the old one) and basic profile fields
- Live-updating event and booking-modal data: spots left and price refresh in the background every ~20–30s, so a seat that filled up on another device shows up before checkout rather than failing only at submit

### Authentication and security
- Email/password registration with OTP verification
- Login with a password, sign-in by a one-time code from the email (setting a password is optional there), changing the password from the profile, and Google OAuth. A code proves the mailbox, so it also confirms the address; other devices are signed out only when the password actually changes
- JWT access tokens with refresh-token rotation and httpOnly cookies
- Redis-backed rate limiting for authentication and sensitive endpoints
- Zod-based validation and shared contracts between API and web

### Admin panel
- Live dashboard (auto-refreshing, no reload needed): revenue, booking flow, booking state and cohort breakdowns over a custom date range, a "needs attention" list, upcoming events, and an activity feed
- Money seen two ways: by tour date (earned, expected, kept from cancellations, to collect on site) or by the date the money moved (received, refunded, net), plus how people paid; each tour has its own money flow for the period and the money of each date
- Visitors, where they come from, and the way from looking to booking; see [Visitor statistics](#visitor-statistics)
- Event CRUD with image upload, multiple occurrences per event, per-occurrence discounts, and status management
- Banner CRUD with drag-to-reorder, per-locale images, scheduling, and optional event targeting
- Booking management with search, filtering, manual (phone/offline) booking creation, check-in, and quantity changes
- Manual bookings can carry an agreed amount or a promo code, the channel they were sold on and their number there
- Moving one booking to another date of the same tour, with an email to the guest and a refund window
- Compensation: giving part of the money back, through Stripe or by hand, while the booking stays as it is
- Confirming a pending booking by hand, and marking a pay-on-arrival booking as paid on site
- Copying a booking's own link and its review link, to send them to the customer in any messenger
- Admin-side booking cancellation with refund strategy options: full, rules-based, or manual
- Date reschedule for an occurrence, with guest notification email and a refund window for anyone who can't make the new date
- Review moderation queue (publish/reject with a reason) and replying to a review as the company
- Adding a review written on another site, with its author, date, photos and the channel it was written on
- Channels: where bookings are sold and reviews are written (the site itself, GetYourGuide, Viator, or any the company adds), used for bookings, reviews or both, archived instead of deleted
- Partners: hotels, guides and others who send customers. Each gets a link and a QR code to print, and whoever comes by it counts for that partner
- User management: role changes, a card with the person's bookings and the source they came from, and editing the guest profiles an admin creates for walk-in/manual bookings (name, phone, email) — a real account's email can only be changed by its owner
- Category CRUD
- Promo codes: percent off, total and per-customer usage limits, validity dates, restriction to one tour or one category, an on/off switch and an admin-only note
- Check-in: scanning the QR from the confirmation email opens the booking on the check-in page, where it is marked as attended; a booking for several people can be checked in one by one (1 of 2)
- Cancellation-policy rules per event (refund percentage by hours before the tour)

### Platform infrastructure
- Swagger/OpenAPI docs at the API endpoint
- Prisma migrations and generated shared schema artifacts
- Letters follow the brand's skin: the same twelve templates, with the card's corners and outline, the headings' typeface, the header alignment, a colour strip on top and the buttons set per skin (see `apps/api/src/infrastructure/mail/mail-skin.ts`)
- MJML email templates (verification, booking confirmation with the check-in QR attached inline and a link to manage the booking, reminder, cancellation, reschedule, review invite/pending/reply, email-changed notice), sent over SMTP or Resend's HTTP API
- Money ledger: every payment, top-up, refund and the Stripe fee of a booking is recorded as its own entry, so what was charged and what is still owed back can always be worked out, and failed refunds are queued and retried
- A per-host sitemap with the three languages linked to each other, `robots.txt`, and structured data for tours and the site
- A `www.` address redirects to the same address without it
- Brand preview hosts (subdomains of the main domain) are closed to search engines, so the copies of one site under one domain are not taken for a duplicate farm
- Background jobs: booking reminders, payment reconciliation, settling paid extra guests, confirmation email retry, refund retry, review invitations, dashboard snapshotting, and erasing visitor hashes past their term
- Docker-based local development; Dockerfiles per app for platform deployment (the project runs in production on Railway, one deployment per brand/customer, sharing one codebase)
- E2E tests covering auth and booking behavior, including concurrent booking scenarios

---

## Brands and skins

Every customer is a **brand** defined in `packages/shared/src/constants/brands.constant.ts`, keyed by the host it is served from (for example `rstour.event-space.space`). A brand carries its name, primary and accent colours, logo, contact details, "About" texts per language and an optional `skin`. `disabledModules` switches off what a customer does not need: promo codes (`promoCodes`) or per-date discounts (`dateDiscounts`). Unknown hosts (including `localhost`) get the default brand, which uses the `classic` skin.

A skin is chosen per brand and is applied through `data-skin` on `<html>`, a `useSkin()` hook and `in-data-[skin=…]:` Tailwind variants. Adding a brand is one entry in that file; adding a skin means following the checklist in [`docs/skins.md`](docs/skins.md), which also lists every component each skin touches and how to preview one locally.

To preview a skin locally, temporarily make `getBrandForHost` in `apps/web/src/config/brands.ts` return a brand with the skin you want, and revert it before committing. After changing types in `packages/shared`, rebuild it with `npm run shared:build`.

---

## Visitor statistics

The site keeps its own statistics, shown on the dashboard (`/admin/dashboard`) and on `/admin/traffic`. Days follow Armenian time.

| Number | What it counts |
|--------|----------------|
| Visitors | Different people over the period, each once |
| New visitors | Those of them whose first visit ever falls in the period |
| Visits | Every arrival. A new one starts after 30 minutes without opening a page, on a new day, or on another host |
| Looked at tours | People who opened at least one tour |
| Started booking | People who opened the booking form |
| Booked on the site | People (by account, not bookings) with a confirmed booking made on the site in the period; bookings added by an admin or made from an admin account are left out |

The chart shows visits, visitors and new visitors per day. Someone who came on two days is on both of them in the chart and once in the card, so the daily visitors add up to more than the card.

- **Who is one person.** A browser keeps a random number in the `es_vid` cookie for a year. A number the server has not seen is matched by a hash of the network address, browser, screen size and language within 30 days, and a match gets the old number back, so private windows and other hosts of the same database do not make a new person. The address itself is not stored, and hashes are erased after 30 days.
- **Limits.** One person on two devices counts as two, as does a private window on another network; two people with identical devices on one network may count as one.
- **Who is not counted.** Admins, known bots, and pages opened without any action (touch, mouse, wheel or key).
- **Where people come from.** The platform (Instagram, Facebook, Google, Telegram, WhatsApp, TikTok) is recognised by the referrer, and partners by the `ref` or `utm_source` label in their link. The label is kept for 30 days. A booking takes the label it was made with, or, when the person came directly, the source of their account. The account keeps the first source that is not direct. The label is removed from the address bar once it is stored.
- **Funnel of a tour.** Looked, saved, started booking, booked.

Statistics hold no host or brand: sites served from one database share them.

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS 4, Framer Motion |
| Backend | NestJS 11, Passport, JWT, cookie-based sessions |
| Database | PostgreSQL 15, Prisma 6 |
| Cache / limits | Redis 7 |
| Validation | Zod via the shared package |
| State | TanStack Query, Zustand |
| Media | Cloudinary |
| Payments | Stripe |
| Email | MJML templates, SMTP or Resend |
| Infra | Docker Compose, Nginx, Railway (production) |

---

## Repository structure

```text
event-space/
├── apps/
│   ├── api/           # NestJS API and Prisma schema
│   └── web/           # Next.js app router frontend
├── packages/
│   └── shared/        # Shared schemas, enums, types, utilities
├── infra/
│   └── nginx/         # Reverse proxy config for production
├── docs/
│   └── skins.md       # Site skins: how they work and how to add one
├── docker-compose.yml
├── docker-compose.prod.yml
└── package.json       # Root workspaces and shared scripts
```

---

## Prerequisites

- Node.js 20+
- Docker Desktop or Docker Engine with Compose
- npm

---

## Quick start

### 1. Install dependencies

```bash
git clone https://github.com/Tigrannnn/Event-space.git
cd event-space
npm install
```

### 2. Configure environment variables

Create a root `.env` file and fill in the required values.

```bash
cp .env.example .env
```

Key variables:

| Variable | Required | Notes |
|----------|----------|-------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `REDIS_URL` | Yes | Example: `redis://localhost:6379` |
| `JWT_ACCESS_SECRET` | Yes | Strong random secret for JWT signing |
| `REVIEW_TOKEN_SECRET` | No | Signs the links guests get by email (booking, review) and the check-in QR; each kind is signed under its own label, derived from `JWT_ACCESS_SECRET` if unset |
| `ALLOWED_ORIGINS` | Yes | Comma-separated list, including `http://localhost:3000` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | For OAuth | Google Cloud Console credentials |
| `SMTP_*` / `MAIL_DEV_MODE` | For email | Set `MAIL_DEV_MODE=true` to log OTPs and other emails in the API console |
| `RESEND_API_KEY` | For email | Optional: sends mail over Resend's HTTP API instead of SMTP (SMTP is blocked below paid tiers on hosts like Railway) |
| `COOKIE_DOMAIN` | No | Widens auth cookies to a parent domain when the API runs on a sibling subdomain of the frontend |
| `CLOUDINARY_*` | For uploads | Used by admin event image and banner uploads; give each environment its own `CLOUDINARY_UPLOAD_FOLDER` |
| `STRIPE_SECRET_KEY` / `STRIPE_PUBLISHABLE_KEY` | For checkout | Stripe keys |
| `STRIPE_WEBHOOK_SECRET` | For webhooks | Stripe webhook signing secret |
| `BOOKING_RESERVATION_TTL_SECONDS` | No | How long a pending booking holds its spot before releasing it; defaults to 120 |
| `API_URL` | Yes | Usually `http://localhost:5000` |
| `PUBLIC_API_URL` | In production | The API's public origin, called by the browser directly; when empty the browser goes through the `/api` rewrite, which works only while both apps share a host |
| `UMAMI_WEBSITE_ID` | No | Turns on Umami analytics on top of the site's own statistics; without it Umami is not loaded |
| `FRONTEND_URL` | Yes | Usually `http://localhost:3000` |
| `NEXT_PUBLIC_APP_URL` | Recommended | Public frontend base URL |

For end-to-end tests, create a `.env.test` file as well.

### 3. Start infrastructure

```bash
docker compose up -d
```

This starts PostgreSQL and Redis.

### 4. Run Prisma migrations

```bash
npm run prisma:generate
cd apps/api && npx dotenv -e ../../.env -- npx prisma migrate deploy
```

`npm run prisma:migrate` runs `migrate dev`: it is for writing a new migration and may ask to reset a database whose history has drifted.

### 5. Start the apps

In two terminals:

```bash
npm run api:dev
npm run web:dev
```

Or build everything at once:

```bash
npm run build:all
```

### 6. Local URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| API | http://localhost:5000 |
| Swagger / OpenAPI | http://localhost:5000/api (disabled when `NODE_ENV=production`) |
| Health | http://localhost:5000/health |
| Prisma Studio | `npm run prisma:studio` |

---

## Useful scripts

```bash
npm run shared:build      # Build shared package
npm run api:dev           # Start NestJS in watch mode
npm run web:dev           # Start Next.js in dev mode
npm run build:all         # Build shared, web, and api
npm run clean             # Remove build artifacts

npm run prisma:generate
npm run prisma:migrate
npm run prisma:studio

npm run test:e2e:prepare
npm run test:e2e
```

Workspace shortcuts are also available:

```bash
npm --workspace apps/web run dev
npm --workspace apps/web run lint

npm --workspace apps/api run start:dev
npm --workspace apps/api run lint
npm --workspace apps/api run test          # unit tests — run a single file at a time, not the whole suite, on a small machine
npm --workspace apps/api run test:e2e
npm --workspace apps/api run test:live     # exercises a live, already-running environment
npm --workspace apps/api run templates:build  # compile .mjml email templates
```

---

## Production deployment

Run the full stack with Docker Compose:

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

The production setup includes the web app, API, PostgreSQL, Redis, and Nginx. The API is kept internal to the Docker network, while the public URL should be exposed through the environment variables.

In practice this project is deployed to Railway rather than a single Compose stack: each brand/customer gets its own Railway deployment of the same codebase (no multi-tenancy — separate databases and environment variables per deployment), built from the `apps/api/Dockerfile` and `apps/web/Dockerfile`. `RESEND_API_KEY` exists because Railway blocks outbound SMTP below its paid tiers.

Make sure production secrets are strong, `NODE_ENV=production` is set, and SMTP/Resend, Cloudinary, and Stripe credentials are configured correctly. Run `npx prisma migrate deploy` (not `migrate dev`) against the production database.

---

## Security notes

- Passwords are hashed with bcrypt
- Sessions use httpOnly cookies with refresh-token rotation
- API authorization is enforced with role-based guards for user and admin access
- CORS is explicitly configured via `ALLOWED_ORIGINS`
- Session cookies are `SameSite=Lax`; requests that change data are refused when their `Origin` is neither in `ALLOWED_ORIGINS` nor the host itself (`OriginGuard`)
- Changing a real account's email requires the current password (when one is set) and a code sent to the new address; the old address is notified after the change
- Do not commit `.env` files to source control

---

## Testing

```bash
cp .env.test.example .env.test
npm run test:e2e:prepare
npm run test:e2e
```

The current test suite covers auth, booking, pricing/discount, admin, and review flows, including concurrent booking scenarios. Unit tests run per-file with `--runInBand`; see `apps/api/package.json` for the exact commands.

---

## License

ISC
