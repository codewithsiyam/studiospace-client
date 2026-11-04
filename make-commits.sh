#!/usr/bin/env bash
# Creates the client's commit history in logical steps, using YOUR git identity.
#   1) git config --global user.name  "Your Name"
#      git config --global user.email "you@example.com"      (the email used on GitHub)
#   2) bash make-commits.sh
#   3) git push -u origin main
set -euo pipefail

if [ -z "$(git config user.name || true)" ] || [ -z "$(git config user.email || true)" ]; then
  echo "Set your git identity first (see the top of this file). Nothing was changed."; exit 1
fi
if git rev-parse --verify HEAD >/dev/null 2>&1; then
  echo "This repository already has commits. Nothing was changed."; exit 1
fi
git init -q -b main 2>/dev/null || true

step() { local msg="$1"; shift; git add -- "$@"; git commit -q -m "$msg"; echo "  committed: $msg"; }

step "chore: initialize Next.js TypeScript client" package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs components.json .gitignore .env.example
step "feat: add design tokens, fonts and global styles" src/app/globals.css src/app/icon.svg src/lib/utils.ts
step "feat: add base UI components" src/components/ui
step "feat: add API client, shared types and validation schemas" src/lib/api.ts src/lib/constants.ts src/lib/formatters.ts src/lib/search-params.ts src/lib/validations.ts src/lib/redirect.ts src/types
step "feat: add theme provider and toast notifications" src/providers src/components/layout/ThemeToggle.tsx src/app/layout.tsx
step "feat: build responsive navbar, mobile menu and footer" src/components/common/Logo.tsx src/components/common/Icons.tsx src/components/layout
step "feat: add generated studio artwork" public scripts
step "feat: create home page hero slider and search" src/components/home/HeroSlider.tsx src/components/home/SearchBar.tsx src/app/page.tsx
step "feat: add featured studios, categories, studio match and info sections" src/components/home
step "feat: implement studio discovery with URL-based filters" src/app/studios/page.tsx src/components/studios/StudioCard.tsx src/components/studios/StudioGrid.tsx src/components/studios/StudioFilters.tsx src/components/studios/StudioSort.tsx src/components/studios/KeywordSearch.tsx src/components/studios/WishlistButton.tsx
step "feat: build studio detail page with gallery, host and reviews" "src/app/studios/[id]" src/components/studios/StudioGallery.tsx src/components/studios/StudioAmenities.tsx src/components/studios/StudioHostCard.tsx src/components/studios/ReviewSection.tsx src/components/studios/ShareButton.tsx src/components/studios/StudioBookingSidebar.tsx
step "feat: add booking dialog, availability calendar and price breakdown" src/components/bookings/AvailabilityCalendar.tsx src/components/bookings/BookingDialog.tsx src/components/bookings/PriceBreakdown.tsx
step "feat: add authentication pages with Better Auth and private route gate" src/hooks src/lib/auth-client.ts src/proxy.ts src/components/auth src/app/login src/app/register
step "feat: add studio listing form with image upload and edit page" src/components/common/Field.tsx src/components/common/ImageUploader.tsx src/components/common/PrivatePage.tsx src/components/studios/StudioForm.tsx src/app/add-studio src/app/studios/edit
step "feat: implement my listings management with delete confirmation" src/app/my-listings src/components/common/ConfirmDialog.tsx
step "feat: add my bookings and host request management" src/components/bookings/BookingsView.tsx src/app/my-bookings src/app/host-requests
step "feat: implement dashboard and saved studios" src/components/dashboard src/app/dashboard src/app/saved
step "feat: add loading skeletons, error boundary, empty states and custom 404" src/app/loading.tsx src/app/error.tsx src/app/not-found.tsx src/components/common
step "feat: add about and how-it-works pages" src/app/about src/app/how-it-works
git add -A
step "docs: add README, acceptance checklist and commit helper" README.md COMMIT_PLAN.md docs make-commits.sh

if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin https://github.com/codewithsiyam/studiospace-client.git
fi
echo; echo "Done: $(git rev-list --count HEAD) commits. Uncommitted files: $(git status --porcelain | wc -l)."
echo "Create the empty repository codewithsiyam/studiospace-client on GitHub, then run: git push -u origin main"
