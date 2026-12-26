# StudioSpace

**Find your space. Create your vision.**
Peer-to-peer marketplace for creative studios: photo studios, sound stages, podcast lounges, music suites and art workshops.

- Live site: https://studiospace-client-five-pi.vercel.app/
- Live API: https://studiospace-server-rose.vercel.app/
- Server repository (Express API): https://github.com/codewithsiyam/studiospace-server

## Highlights

- Request-based booking: a booking is `Pending` until the host confirms it. Guests cancel Pending requests; hosts confirm, decline, cancel or complete.
- Server-side double-booking prevention (HTTP 409) with a visual availability calendar that shows confirmed slots.
- Creative Studio Match: pick an activity (photography, filming, podcasting, music, workshop) and see matching categories from real listings.
- Transparent pricing: hourly rate, duration, rental subtotal, security deposit and estimated total shown separately (no payment is collected).
- Host tools: add/edit/delete listings with ownership checks, active/inactive status, booking request management, dashboard statistics from real records.
- Auth with Better Auth (email + password, Google), HTTPOnly session cookies, private routes that survive a hard reload.
- Search and filters live in the URL (`/studios?category=photo-studio&minPrice=20...`), backend filtering, sorting and pagination.
- Light (default) and fully designed dark theme, Sonner toasts, custom dialogs (no `alert`/`confirm`), skeletons, empty states, custom 404.
- Reviews only from completed bookings; seeded demo reviews are labelled "Demo".

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui-style components (Radix UI) · Better Auth client · React Hook Form + Zod · Swiper · Sonner · next-themes · date-fns · lucide-react.

## Run locally

```bash
# 1) start the API first (see the server README): MongoDB + `npm run seed` + `npm run dev`  -> http://localhost:5000
# 2) client
cp .env.example .env.local
npm install
npm run dev          # http://localhost:3000
npm run typecheck
npm run build && npm start
```

### Environment variables

| Name | Where | Purpose |
|---|---|---|
| `API_URL` | server only | Express API origin. `next.config.ts` proxies `/api/*` to it, so the browser only talks to this site and session cookies stay first-party. |
| `NEXT_PUBLIC_SITE_URL` | public | Site URL used for metadata/share links (optional locally). |

No secrets live in the client. The imgbb key and Google secret stay on the server.

## Examiner test accounts

Created by `npm run seed` in the server repo. Password for all: `Studio123`

| Email | Use it to |
|---|---|
| `examiner@studiospace.demo` | Host and guest: owns 3 listings, has requests and bookings in every status, one Completed booking you can review |
| `host@studiospace.demo` | Host with pending requests |
| `guest@studiospace.demo` | Guest sending requests to the examiner's studios |

Google login needs your own Google OAuth credentials (see the server README). Forgot password and email verification are intentionally not implemented.

## Deploying (Vercel)

1. Deploy the API first (Render) and note its URL.
2. Import this repo in Vercel and set `API_URL=https://<your-api>.onrender.com`.
3. On the API set `BETTER_AUTH_URL` and `CLIENT_URL` to the Vercel URL, and add `https://<vercel-url>/api/auth/callback/google` to the Google OAuth redirect URIs.
4. Run the production checks in `docs/ACCEPTANCE_CHECKLIST.md` on the live URLs.

## Images

The seeded listings use generated illustrations from `scripts/generate-art.mjs` (`npm run art`). Replace files in `public/images/` with real photography for a more cinematic look, or upload real photos when you add a studio (stored on imgbb).

## Project structure

```
src/app            routes (App Router), loading/error/not-found
src/components     layout, home, studios, bookings, dashboard, auth, common, ui
src/lib            api client, constants, validations, formatters
src/proxy.ts       private-route gate (cookie presence); the API verifies every request
```

## Troubleshooting

- **"Studios are taking a moment to load" on the homepage:** the server (Express) is not reachable or MongoDB is down. Start MongoDB, run `npm run seed` and `npm run dev` in `studiospace-server`, then run `npm run check:api` here. In development the message on the page also shows which address was tried. See the server README for the full list.
- **Login works but private pages bounce to /login:** open the site through the same address you used to log in (`http://localhost:3000`) and make sure the server's `BETTER_AUTH_URL` and `CLIENT_URL` are exactly that address.

## Git history

`make-commits.sh` creates the 20 commits in logical steps with your own identity (`git config user.name` and `user.email` must be set). Then create the empty GitHub repository `codewithsiyam/studiospace-client` and run `git push -u origin main`.
