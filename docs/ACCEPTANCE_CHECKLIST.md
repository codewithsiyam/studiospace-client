# StudioSpace acceptance checklist

How to read the **Evidence** column: `unit` = server vitest suite (57 tests), `e2e` = `npm run e2e` in the server repo (18 live checks against a real MongoDB 8 and the running API), `ui` = headless Firefox run against the production build (14 checks), `build` = `tsc` + `next build`, `curl` = HTTP checks against the running stack. **Not run** means the code exists but I did not exercise it, or it needs something I do not have (credentials, a deployment).

Local run issue fixed: the homepage message came from the API being unreachable (MongoDB down made the API exit after 30 s) and from an over-strict rate limit counting server-side page renders. See the troubleshooting sections.

Run on: Node 22, MongoDB 8.3 (local, standalone), Next.js 16 production build, API in dev mode.

| # | Requirement | Where | Evidence | Result |
|---|---|---|---|---|
| 1 | Navbar with logo, 4 links, Login/Register, avatar dropdown (Dashboard, Add Studio, My Listings, My Bookings, Logout), sticky, active route | `components/layout/*` | ui (login, dropdown, logout, mobile menu) | Pass |
| 2 | Footer with mission, links, categories, newsletter, X logo | `components/layout/Footer.tsx` | build; visual only | Pass (not click-tested) |
| 3 | Hero slider, 3+ slides (Swiper) with Explore / Host CTAs | `components/home/HeroSlider.tsx` | ui | Pass |
| 4 | Featured studios: exactly up to 6 from MongoDB via `.limit(6)` | `GET /api/studios/featured` | ui (6 cards), server tests | Pass |
| 5 | Categories link to `/studios?category=<slug>` | `components/home/CategorySection.tsx` | ui | Pass |
| 6 | How booking works + host guarantee sections (only real claims) | `components/home/*` | build; visual only | Pass (not click-tested) |
| 7 | Explore: backend filters, sort, pagination, URL query params survive reload | `app/studios/page.tsx`, `studio.filters.ts` | ui, unit | Pass |
| 8 | Studio details: gallery, amenities, host, reviews, booking modal | `app/studios/[id]` | ui (open page + modal) | Pass (gallery lightbox not click-tested) |
| 9 | Login / Register, inline validation, password rules (6+, upper, lower) client and server | `components/auth/*`, `auth.ts` hook | ui (wrong password, login), unit (policy) | Pass (register UI not click-tested) |
| 10 | After register go to Login; no email verification / reset | `RegisterForm.tsx`, `autoSignIn: false` | code review only | Not run in browser |
| 11 | Google login | `GoogleButton.tsx`, `auth.ts` | needs Google credentials | **Not run** |
| 12 | Private routes, session survives hard reload | `proxy.ts`, `PrivatePage` | curl (307 without cookie, 200 with), ui (reload on 5 routes) | Pass |
| 13 | JWT in HTTPOnly cookie, 401 on POST /api/studios, DELETE /api/studios/:id, POST /api/bookings | `auth.ts` (`cookieCache.strategy: "jwt"`), `authenticate` | e2e, unit (17 routes), curl (`HttpOnly; SameSite=Lax`) | Pass in dev. `Secure` flag in production not observed |
| 14 | Never trust browser identity; ownership enforced server-side (403) | services | e2e (403 edit/delete), unit | Pass |
| 15 | Add studio (all fields, read-only host info), toast, redirect to /my-listings | `StudioForm.tsx` | ui (validation errors only) | Partly run: successful create needs an imgbb key |
| 16 | Image upload via imgbb through the server, progress, validation | `ImageUploader.tsx`, `upload.service.ts` | needs `IMGBB_API_KEY` | **Not run** |
| 17 | My listings (owner only), Update, Delete with custom modal | `app/my-listings` | ui (edit + revert, delete dialog dismissed) | Pass (confirming a delete not run in browser) |
| 18 | Update studio prefilled, PATCH, toast, redirect | `app/studios/edit/[id]` | ui | Pass |
| 19 | Booking saved as Pending; price computed on the server; validations | `booking.service.ts` | e2e (subtotal), unit | Pass |
| 20 | Double-booking prevention, HTTP 409, re-check on confirm, concurrent confirms | `utils/lock.ts`, `booking.service.ts` | e2e (409, back-to-back allowed, concurrent: one 200 and one 409), unit | Pass on a single MongoDB node. Uses a database lock document; not tested on Atlas or with several API instances |
| 21 | My Bookings with status badges and Cancel for Pending | `BookingsView.tsx` | ui (list, cancel dialog opened and dismissed), e2e (cancel) | Pass |
| 22 | Host booking management (confirm, decline, cancel, complete) | `app/host-requests` | ui (confirm), e2e | Pass (decline/complete not run in browser) |
| 23 | Availability calendar shows confirmed slots | `AvailabilityCalendar.tsx` | ui (booked hours struck through) | Pass |
| 24 | Transparent price breakdown | `PriceBreakdown.tsx`, `BookingsView.tsx` | ui (visual) | Pass |
| 25 | Creative Studio Match from real data | `StudioMatch.tsx`, `GET /api/studios/match` | unit (query validation) | Not run in browser |
| 26 | Host dashboard with real statistics | `app/dashboard`, `dashboard.service.ts` | ui, curl | Pass |
| 27 | Active/Inactive listings; inactive cannot be booked | service + `StudioForm`, `my-listings` | unit | Pass (toggle not click-tested) |
| 28 | Reviews only after a Completed booking; demo reviews labelled | `review.service.ts`, `ReviewSection.tsx` | unit | Not run in browser |
| 29 | Wishlist (hearts, unique per user) | `WishlistButton.tsx`, wishlist routes | unit (route auth) | Not run in browser |
| 30 | Light/dark theme, persisted, no flash | `AppProviders.tsx`, `ThemeToggle.tsx` | ui (toggle, reload) | Pass. Contrast not audited with a tool |
| 31 | Skeletons, error boundary, empty states, custom 404 | `loading.tsx`, `error.tsx`, `not-found.tsx` | ui (404), build; skeletons seen in code only | Pass |
| 32 | Sonner toasts and custom dialogs, no `alert` / `confirm` | whole client | `grep` finds no `alert(`/`confirm(` | Pass |
| 33 | Responsive: no horizontal overflow on 5 key pages | all | ui at the browser's minimum width (500 px; not 320 px) | Pass at 500 px only |
| 34 | Separate repos, 15 client and 8 server commits | `make-commits.sh` + `COMMIT_PLAN.md` in each | Script dry-run in throwaway copies: 20 client and 12 server commits, nothing left uncommitted. **No real commits exist yet**: no git identity or GitHub access was available here, and an identity must not be invented | **Not done: run the script with your identity, then push** |
| 35 | Live deployment | Vercel + Render | not deployed | **Not done** |
| 36 | PDF invoice (optional) | | not built | Not built |

## Examiner workflow (5 minutes)

1. Log in as `examiner@studiospace.demo` / `Studio123`. Open Dashboard, My Listings, Booking Requests.
2. Edit a listing, save, check the toast and redirect.
3. Log out. Log in as `guest@studiospace.demo`. Open a studio of the examiner, press Book Workspace Now, pick a free hour, send the request. It appears in My Bookings as Pending.
4. Log back in as the examiner, confirm it in Booking Requests. Reopen the studio as the guest: the hour is now blocked.
5. Try an overlapping booking through the API or by racing two confirmations: the second gets HTTP 409.
