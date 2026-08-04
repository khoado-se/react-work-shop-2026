# Audit Report - 2026-08-04 - Phase 1 API + Shared Layout Slice

## What changed
- Migrated [apps/web/src/api.ts](apps/web/src/api.ts) from jsonplaceholder todo API to typed dummyjson ecommerce API methods.
- Added shared Furniro-style layout components:
  - [apps/web/src/components/header.tsx](apps/web/src/components/header.tsx)
  - [apps/web/src/components/footer.tsx](apps/web/src/components/footer.tsx)
  - [apps/web/src/components/page-hero.tsx](apps/web/src/components/page-hero.tsx)
- Wired a shared site layout (header + outlet + footer) into routed pages via [apps/web/src/app/router.tsx](apps/web/src/app/router.tsx).
- Updated placeholder pages to use reusable hero section and page-specific background assets.
- Updated global base style to use Poppins and white background to align with Furniro references.

## Files created, modified, or deleted

### Created
- apps/web/src/components/header.tsx
- apps/web/src/components/footer.tsx
- apps/web/src/components/page-hero.tsx
- output/2026-08-04-phase1-api-layout-slice.md

### Modified
- apps/web/src/api.ts
- apps/web/src/app/router.tsx
- apps/web/src/pages/about.tsx
- apps/web/src/pages/cart.tsx
- apps/web/src/pages/checkout.tsx
- apps/web/src/pages/contact.tsx
- apps/web/src/pages/page-placeholder.tsx
- apps/web/src/pages/product-detail.tsx
- apps/web/src/pages/shop.tsx
- apps/web/src/styles.css

### Deleted
- None

## Reason for each change
- [apps/web/src/api.ts](apps/web/src/api.ts):
  - Replaced placeholder todo API with typed ecommerce contracts and methods for products, categories, compare, posts, post details, cart actions, checkout, and contact based on README dummyjson endpoints.
  - Kept a temporary compatibility `getTodos()` adapter so current Home page behavior remains functional during incremental migration.
- [apps/web/src/components/header.tsx](apps/web/src/components/header.tsx):
  - Added reusable site navigation matching static Furniro structure with route-aware active state.
- [apps/web/src/components/footer.tsx](apps/web/src/components/footer.tsx):
  - Added shared footer with data-driven links and newsletter form shell per static references.
- [apps/web/src/components/page-hero.tsx](apps/web/src/components/page-hero.tsx):
  - Added reusable inner-page hero with breadcrumb pattern used across Shop/About/Contact/Cart/Checkout/Product Detail placeholder pages.
- [apps/web/src/app/router.tsx](apps/web/src/app/router.tsx):
  - Converted to nested layout route so all pages share common header/footer while preserving page routing structure.
- [apps/web/src/pages/page-placeholder.tsx](apps/web/src/pages/page-placeholder.tsx):
  - Integrated reusable hero component and configurable background image source for each page.
- [apps/web/src/pages/shop.tsx](apps/web/src/pages/shop.tsx), [apps/web/src/pages/product-detail.tsx](apps/web/src/pages/product-detail.tsx), [apps/web/src/pages/cart.tsx](apps/web/src/pages/cart.tsx), [apps/web/src/pages/contact.tsx](apps/web/src/pages/contact.tsx), [apps/web/src/pages/about.tsx](apps/web/src/pages/about.tsx), [apps/web/src/pages/checkout.tsx](apps/web/src/pages/checkout.tsx):
  - Provided hero image mapping per page to align with static Furniro assets.
- [apps/web/src/styles.css](apps/web/src/styles.css):
  - Updated base typography/background to better match Furniro visual baseline.

## Important implementation details
- API methods include typed request/response structures for:
  - Products, product detail, categories, compare list
  - Posts and post detail
  - Cart fetch/add/update/remove
  - Checkout submit
  - Contact submit
- Dummyjson custom-response URLs are stored in a local `endpoint` map in [apps/web/src/api.ts](apps/web/src/api.ts).
- Route shell composition is implemented with nested routes and `Outlet` in [apps/web/src/app/router.tsx](apps/web/src/app/router.tsx).
- Home behavior remains intact by leaving [apps/web/src/pages/home.tsx](apps/web/src/pages/home.tsx) and [apps/web/src/app.tsx](apps/web/src/app.tsx) logic unchanged, only wrapping it with shared layout.
- Validation executed successfully:
  - `pnpm.cmd --filter @react-workshop/web typecheck`

## Assumptions made
- Using README dummyjson custom-response URLs is acceptable for this phase even when dynamic endpoints exist.
- Product Detail placeholder can temporarily use a shared hero background until its full page implementation in Phase 2.
- Keeping temporary compatibility function `getTodos()` is preferred to avoid breaking current Home starter content during phased migration.

## Remaining TODOs or known issues
- TODO: Replace compatibility `getTodos()` usage in [apps/web/src/app.tsx](apps/web/src/app.tsx) with product-focused feature modules in Phase 2.
- TODO: Implement full page content and feature logic for Shop/Product Detail/Cart/Contact/About/Checkout; these routes currently use placeholder body content.
- TODO: Add cart state with Zustand and integrate cart API mutations.
- TODO: Add feature-based folder modules (`features/products`, `features/cart`, etc.) and move API consumers there.
- Known issue: Header has desktop nav links only (mobile menu behavior not implemented yet).
