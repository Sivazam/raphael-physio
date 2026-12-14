# Physiotherapy Clinic Website

A full website and admin panel for a physiotherapy and rehabilitation centre: patients can read about services, browse an exercise library and request appointments, and clinic staff manage the content and bookings from an admin dashboard.

Live site: https://raphael-physio.vercel.app

## What it does

**Public site**
- Services and service detail pages
- Team and therapist profiles
- Exercise library with a page per exercise
- Patient education, patient stories and Google reviews
- Appointment request form and contact form
- Privacy and terms pages

**Admin dashboard** (sign-in required, new admins wait for approval)
- Appointment requests, contact messages
- Services, team, exercises, patient stories
- Clinic settings and user management

**Behind the scenes**
- Google reviews are synced on a schedule (`GOOGLE_PLACES_API_KEY`, `GOOGLE_REVIEWS_SYNC_INTERVAL_HOURS`)
- SMS notifications go through a queue table, with the provider set by `SMS_PROVIDER`
- Content (services, therapists, exercises, hours) is stored in a database, not hard-coded
- **Two storage paths:** a local SQLite database (Prisma) when one is available, and Firestore over REST on serverless hosts such as Vercel that have no database file (see `src/lib/store.ts`)

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui (Radix) · Prisma with SQLite · Firebase (admin sign-in and the hosted Firestore store) · Bun

## Getting started

```bash
bun install            # or: npm install
cp .env.example .env   # then fill in the values
bun run db:push        # create the SQLite database
bun run db:seed        # load starter content
bun run db:seed-firestore   # optional: copy that content to Firestore for hosted deployments
bun run dev            # http://localhost:3000
```

Other scripts: `build`, `start`, `lint`, `db:generate`.

Environment variables are listed in `.env.example`. Never commit your real `.env`.

## Documentation

- `docs/deployment.md`: running it on a server behind Caddy
- `DESIGN_SYSTEM.md`: colours, type and layout rules
- `docs/content-needed.md`: content required before launch

## Screenshots

_To be added._
