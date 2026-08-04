# Audit Report - 2026-08-04 - Wire useCart into Product Detail and Cart

## What changed
- Replaced the Product Detail placeholder with a real product detail experience.
- Replaced the Cart placeholder with a real cart table and totals sidebar.
- Wired add, update quantity, and remove actions via the existing useCart hook.
- Added a dedicated product detail data hook to resolve product by route id.

## Files created, modified, or deleted

### Created
- apps/web/src/features/products/hooks/use-product-detail.ts
- output/2026-08-04-wire-usecart-productdetail-cart.md

### Modified
- apps/web/src/pages/product-detail.tsx
- apps/web/src/pages/cart.tsx

### Deleted
- None

## Reason for each change
- apps/web/src/features/products/hooks/use-product-detail.ts:
  - Added route-aware product loading to support Product Detail page rendering and add-to-cart action with real product data.
- apps/web/src/pages/product-detail.tsx:
  - Implemented real UI with image/gallery, quantity controls, add-to-cart button, and cart feedback so cart mutation flow is visible from PDP.
- apps/web/src/pages/cart.tsx:
  - Implemented cart items table with quantity increment/decrement and remove action, plus totals and clear-cart control so update/remove flows are visible.

## Important implementation details
- Product Detail page:
  - Uses route param `productId` via useParams.
  - Loads product using `useProductDetail` and maps fallback title/description/image fields.
  - Calls `addItem({ product, quantity })` from useCart.
- Cart page:
  - Uses `useCart` state (`cart`, `isLoadingCart`, `isErrorCart`, `error`) and actions (`updateQuantity`, `removeItem`, `clearCart`).
  - Quantity controls call `updateQuantity({ productId, quantity })`.
  - Remove button calls `removeItem(productId)`.
  - Totals section uses normalized store totals for subtotal and total.
- Currency formatting:
  - Both pages use localized IDR formatter for consistent Furniro-like price display.
- Validation run:
  - `pnpm.cmd --filter @react-workshop/web typecheck` passed successfully.

## Assumptions made
- For this step, product detail lookup from product list is acceptable until dedicated product detail endpoint integration is finalized.
- Existing useCart optimistic behavior is acceptable even if remote cart mutation mock endpoints are unstable.
- Keeping all changes limited to Product Detail and Cart pages matches the scope of this request.

## Remaining TODOs or known issues
- TODO: Add rollback strategy in useCart on mutation failure to avoid stale optimistic state when API mutation fails.
- TODO: Connect Add To Cart action from Shop cards as a follow-up for consistent cart entry points.
- TODO: Expand Product Detail to include full static-reference sections (sizes, colors, tabs, related products) in later phase.
- Known issue: Cart mutation endpoint reliability for add/update/remove should be reverified against final mock contracts.
