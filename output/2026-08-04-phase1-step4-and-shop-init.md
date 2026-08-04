# Audit Report - 2026-08-04 - Phase 1 Step 4 + Shop Initialization

## What changed
- Added Zustand dependency and monorepo catalog entry.
- Implemented cart client state in a dedicated Zustand store.
- Connected cart API calls with TanStack Query mutations and optimistic local updates.
- Introduced product filter/pagination hooks with URL search param synchronization.
- Replaced Shop placeholder with a real product listing page powered by live query data.
- Hardened API type normalization to support current dummyjson custom-response payload shapes.

## Files created, modified, or deleted

### Created
- apps/web/src/stores/cart-store.ts
- apps/web/src/features/cart/types.ts
- apps/web/src/features/cart/hooks/use-cart.ts
- apps/web/src/features/products/types.ts
- apps/web/src/features/products/hooks/use-product-filter.ts
- apps/web/src/features/products/hooks/use-products.ts
- apps/web/src/features/products/components/product-card.tsx
- apps/web/src/features/products/components/product-grid.tsx
- output/2026-08-04-phase1-step4-and-shop-init.md

### Modified
- apps/web/src/api.ts
- apps/web/src/pages/shop.tsx
- apps/web/package.json
- pnpm-workspace.yaml
- pnpm-lock.yaml

### Deleted
- None

## Reason for each change
- apps/web/package.json, pnpm-workspace.yaml, pnpm-lock.yaml:
  - Added `zustand` via monorepo catalog to follow workspace dependency conventions.
- apps/web/src/stores/cart-store.ts:
  - Added centralized cart client state with `add/update/remove/clear` actions and derived totals.
- apps/web/src/features/cart/types.ts:
  - Added normalized cart structures and adapters from API payloads into store-friendly shape.
- apps/web/src/features/cart/hooks/use-cart.ts:
  - Added TanStack Query integration for cart fetching and cart mutations (`addToCart`, `updateCart`, `removeFromCart`) with optimistic local updates and server resync.
- apps/web/src/features/products/types.ts:
  - Defined strongly typed filter, sorting, pagination, and normalized shop product/category models.
- apps/web/src/features/products/hooks/use-product-filter.ts:
  - Added URL-driven filter state management for category, sort, page size, page, and keyword query.
- apps/web/src/features/products/hooks/use-products.ts:
  - Added data fetching for products/categories and client-side filtering, sorting, and pagination logic.
- apps/web/src/features/products/components/product-card.tsx:
  - Added Furniro-style product card using shared `@react-workshop/ui/card` primitives.
- apps/web/src/features/products/components/product-grid.tsx:
  - Added reusable grid renderer and empty-state handling.
- apps/web/src/pages/shop.tsx:
  - Replaced placeholder with real filter toolbar, query-driven grid, and pagination controls.
- apps/web/src/api.ts:
  - Updated response typing and compatibility for custom payload keys (`items` vs `products`, cart shapes), enabling robust feature integration.

## Important implementation details
- Cart response normalization supports both response variants:
  - direct cart object
  - wrapped `{ cart: ... }` object
- Product response normalization supports both:
  - `products`
  - `items`
- Shop page controls are URL-synced via `useSearchParams`, enabling sharable filter URLs and browser navigation compatibility.
- Pagination clamps invalid page values and auto-corrects URL page when filters reduce available pages.
- Kept implementation scoped to requested Phase 1 Step 4 and initial Phase 2 Shop setup only.
- Validation executed:
  - `pnpm.cmd --filter @react-workshop/web typecheck` (passed)

## Assumptions made
- Dummyjson custom-response endpoints are the intended data source for workshop implementation even when payload keys differ from standard dummyjson.
- Full server semantics for add/update/remove cart endpoints are not guaranteed in mocks; local optimistic updates remain primary UX behavior.
- Shop filtering and sorting can be client-side for this phase because endpoint currently returns a manageable product set.

## Remaining TODOs or known issues
- TODO: Integrate cart actions into Product Detail and Cart pages UI flows.
- TODO: Build dedicated cart page components (`cart-item`, `cart-summary`) and wire `useCart` hook.
- TODO: Split API functions into feature-local modules if the team decides to move away from central `api.ts` in Phase 2.
- TODO: Add tests for `use-product-filter`, `use-products`, cart store actions, and cart hook mutation behavior.
- Known issue: Cart mutation endpoints for add/update/remove returned 404 during manual probing in this environment; the feature still supports optimistic updates and sync attempts, but backend response behavior should be revalidated with final/mock endpoints.
