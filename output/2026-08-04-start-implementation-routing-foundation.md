# Audit Report - 2026-08-04 - Start Implementation (Routing Foundation)

## What changed
- Started Phase 1 foundation by introducing route-based app bootstrapping.
- Extracted React Query provider setup into a dedicated providers module.
- Added a React Router configuration with 7 page routes.
- Added initial page modules for Home, Shop, Product Detail, Cart, Contact, About, and Checkout.
- Added workspace catalog support and app dependency entry for React Router.

## Files created, modified, or deleted

### Created
- apps/web/src/app/providers.tsx
- apps/web/src/app/router.tsx
- apps/web/src/pages/home.tsx
- apps/web/src/pages/page-placeholder.tsx
- apps/web/src/pages/shop.tsx
- apps/web/src/pages/product-detail.tsx
- apps/web/src/pages/cart.tsx
- apps/web/src/pages/contact.tsx
- apps/web/src/pages/about.tsx
- apps/web/src/pages/checkout.tsx
- output/2026-08-04-start-implementation-routing-foundation.md

### Modified
- apps/web/src/main.tsx
- apps/web/package.json
- pnpm-workspace.yaml
- pnpm-lock.yaml

### Deleted
- None

## Reason for each change
- apps/web/src/main.tsx:
  - Moved from direct App rendering to provider + router composition so page-level routing can scale to the 7-page ecommerce plan.
- apps/web/src/app/providers.tsx:
  - Centralized QueryClient configuration to keep entrypoint simple and make future provider composition easier.
- apps/web/src/app/router.tsx:
  - Added the 7 route definitions required by Phase 1 (`/`, `/shop`, `/products/:productId`, `/cart`, `/contact`, `/about`, `/checkout`).
- apps/web/src/pages/home.tsx:
  - Preserved existing starter UI behavior by reusing the current App component as the Home page target.
- apps/web/src/pages/page-placeholder.tsx and route page files:
  - Added lightweight placeholders so each planned route resolves immediately and can be implemented incrementally in Phase 2.
- pnpm-workspace.yaml:
  - Added `react-router-dom` catalog entry to satisfy this repository's catalog-based dependency convention.
- apps/web/package.json and pnpm-lock.yaml:
  - Registered and locked `react-router-dom` for the web app runtime.

## Important implementation details
- React Router dependency installed via `pnpm.cmd` because PowerShell policy blocks direct script shim execution for `pnpm` in this environment.
- Router implementation uses `createBrowserRouter` + `RouterProvider` for future nested layout and data APIs.
- Existing demo feature code in `apps/web/src/app.tsx` remains intact and is surfaced through `HomePage` to avoid regressions during the first migration step.
- Validation executed: `pnpm.cmd --filter @react-workshop/web typecheck` (successful).

## Assumptions made
- "Start implementation" means beginning with the highest-priority Phase 1 foundation tasks from the active implementation plan.
- It is acceptable to introduce temporary page placeholders to establish navigable routes before full page builds.
- Existing untracked changes under `.github/prompts/` are user-owned and intentionally left untouched.

## Remaining TODOs or known issues
- TODO: Implement shared Furniro layout components (Header, Footer, Page Hero).
- TODO: Replace placeholder pages with full implementations aligned to `static/*.html` references.
- TODO: Migrate API layer from jsonplaceholder todos to dummyjson ecommerce endpoints and typed contracts.
- TODO: Add cart state with Zustand and integrate server sync.
- Known issue: Most new routes currently render placeholders and not final feature content yet.
