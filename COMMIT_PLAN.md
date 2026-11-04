# Commit sequence (client)

`make-commits.sh` runs exactly this sequence (this file is generated from it, so the two always agree).
It needs your git identity (`git config user.name` / `user.email`). The history is a logical grouping of the finished code by layer, not a record of when each file was written; every commit gets the real date on which it is created.
Intermediate commits may not build on their own because files import each other; the final one does.

```bash
git init -b main
git add package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs components.json .gitignore .env.example
git commit -m "chore: initialize Next.js TypeScript client"

git add src/app/globals.css src/app/icon.svg src/lib/utils.ts
git commit -m "feat: add design tokens, fonts and global styles"

git add src/components/ui
git commit -m "feat: add base UI components"

git add src/lib/api.ts src/lib/constants.ts src/lib/formatters.ts src/lib/search-params.ts src/lib/validations.ts src/lib/redirect.ts src/types
git commit -m "feat: add API client, shared types and validation schemas"

git add src/providers src/components/layout/ThemeToggle.tsx src/app/layout.tsx
git commit -m "feat: add theme provider and toast notifications"

git add src/components/common/Logo.tsx src/components/common/Icons.tsx src/components/layout
git commit -m "feat: build responsive navbar, mobile menu and footer"

git add public scripts
git commit -m "feat: add generated studio artwork"

git add src/components/home/HeroSlider.tsx src/components/home/SearchBar.tsx src/app/page.tsx
git commit -m "feat: create home page hero slider and search"

git add src/components/home
git commit -m "feat: add featured studios, categories, studio match and info sections"

git add src/app/studios/page.tsx src/components/studios/StudioCard.tsx src/components/studios/StudioGrid.tsx src/components/studios/StudioFilters.tsx src/components/studios/StudioSort.tsx src/components/studios/KeywordSearch.tsx src/components/studios/WishlistButton.tsx
git commit -m "feat: implement studio discovery with URL-based filters"

git add "src/app/studios/[id]" src/components/studios/StudioGallery.tsx src/components/studios/StudioAmenities.tsx src/components/studios/StudioHostCard.tsx src/components/studios/ReviewSection.tsx src/components/studios/ShareButton.tsx src/components/studios/StudioBookingSidebar.tsx
git commit -m "feat: build studio detail page with gallery, host and reviews"

git add src/components/bookings/AvailabilityCalendar.tsx src/components/bookings/BookingDialog.tsx src/components/bookings/PriceBreakdown.tsx
git commit -m "feat: add booking dialog, availability calendar and price breakdown"

git add src/hooks src/lib/auth-client.ts src/proxy.ts src/components/auth src/app/login src/app/register
git commit -m "feat: add authentication pages with Better Auth and private route gate"

git add src/components/common/Field.tsx src/components/common/ImageUploader.tsx src/components/common/PrivatePage.tsx src/components/studios/StudioForm.tsx src/app/add-studio src/app/studios/edit
git commit -m "feat: add studio listing form with image upload and edit page"

git add src/app/my-listings src/components/common/ConfirmDialog.tsx
git commit -m "feat: implement my listings management with delete confirmation"

git add src/components/bookings/BookingsView.tsx src/app/my-bookings src/app/host-requests
git commit -m "feat: add my bookings and host request management"

git add src/components/dashboard src/app/dashboard src/app/saved
git commit -m "feat: implement dashboard and saved studios"

git add src/app/loading.tsx src/app/error.tsx src/app/not-found.tsx src/components/common
git commit -m "feat: add loading skeletons, error boundary, empty states and custom 404"

git add src/app/about src/app/how-it-works
git commit -m "feat: add about and how-it-works pages"

git add -A   # everything not yet committed goes into the last commit
git add README.md COMMIT_PLAN.md docs make-commits.sh
git commit -m "docs: add README, acceptance checklist and commit helper"

git remote add origin https://github.com/codewithsiyam/studiospace-client.git
git push -u origin main
```

That is 20 commits. Only report commits that actually exist in your repository.
