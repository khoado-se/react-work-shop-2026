# Plan: React Workshop 2026 Ecommerce Implementation

Build a complete Furniro ecommerce application with 7 pages (Home, Shop, Product Detail, Cart, Contact, About, Checkout) meeting 70% visual similarity to Figma design, full responsiveness, 70% test coverage, and passing all quality checks (lint, typecheck, test, build).

## TL;DR

Transform the current demo app into a fully functional ecommerce site following workshop best practices: feature-based architecture, React Router navigation, TanStack Query for server state, Zustand for cart client state, React Hook Form for forms, comprehensive unit tests, and Furniro design system adherence.

---

## Steps

### Phase 1: Foundation & Infrastructure (3-5 parallel tasks)

1. **Add React Router dependency and routing infrastructure**  
   - Install `react-router-dom` v7+ (catalog version if available)
   - Create `apps/web/src/app/router.tsx` with BrowserRouter and 7 route definitions
   - Create `apps/web/src/app/providers.tsx` moving QueryClientProvider setup
   - Update `apps/web/src/main.tsx` to use new router structure
   - *Parallel with steps 2-3*

2. **Update API layer for dummyjson ecommerce endpoints**  
   - Replace placeholder in `apps/web/src/api.ts` with dummyjson base URL
   - Define TypeScript types for Products, Categories, Cart, Posts, Contact, Checkout responses
   - Create API client methods matching README API examples (11 endpoints)
   - *Parallel with step 1*

3. **Create shared layout components matching static HTML**  
   - `apps/web/src/components/header.tsx` - Navigation with Furniro logo, links, icons
   - `apps/web/src/components/footer.tsx` - Footer with links, address, newsletter
   - `apps/web/src/components/page-hero.tsx` - Reusable page banner component
   - Reference `static/index.html` header/footer structure and Tailwind classes
   - *Parallel with steps 1-2*

4. **Add cart state management with Zustand**  
   - Install `zustand` (add to catalog if needed)
   - Create `apps/web/src/stores/cart-store.ts` with add/update/remove/clear actions
   - Integrate with TanStack Query mutations for server sync
   - *Depends on step 2 (API types)*

5. **Set up feature folder structure**  
   - Create directories: `features/products`, `features/cart`, `features/posts`, `features/contact`, `features/checkout`
   - Each with subdirectories: `api/`, `components/`, `hooks/`, `types/`
   - *Can start in parallel, populate during phase 2*

### Phase 2: Page Implementation (Independent, can parallelize by page)

6. **Home page** (`apps/web/src/pages/home.tsx`)  
   - Hero section with CTA button
   - Product range/category section (3-4 cards)
   - Featured products grid (8 products) using TanStack Query
   - Product card component in `features/products/components/product-card.tsx`
   - Reference `static/index.html` for layout structure
   - *Depends on steps 1, 2, 3, 5*

7. **Shop page** (`apps/web/src/pages/shop.tsx`)  
   - Page hero with breadcrumb
   - Product filtering UI (category, price, sort)
   - Paginated product grid
   - Filter state management with URL search params
   - Product filter hook in `features/products/hooks/use-product-filter.ts`
   - Reference `static/shop.html`
   - *Depends on steps 1, 2, 3, 5*

8. **Product Detail page** (`apps/web/src/pages/product-detail.tsx`)  
   - Product images gallery
   - Product information (title, price, description, SKU, category)
   - Size/color selectors (if applicable)
   - Quantity input and "Add to Cart" button
   - Related products section
   - Integration with cart store from step 4
   - Reference `static/product-detail.html`
   - *Depends on steps 1, 2, 3, 4, 5*

9. **Cart page** (`apps/web/src/pages/cart.tsx`)  
   - Cart items table with quantity controls
   - Remove item functionality
   - Cart totals sidebar
   - "Proceed to Checkout" button
   - Empty cart state
   - Cart components in `features/cart/components/`
   - Reference `static/cart.html`
   - *Depends on steps 1, 2, 3, 4, 5*

10. **Contact page** (`apps/web/src/pages/contact.tsx`)  
    - Contact form with React Hook Form + validation
    - Address and contact information display
    - Form submission to dummyjson contact endpoint
    - Success/error message display
    - Contact form component in `features/contact/components/contact-form.tsx`
    - Reference `static/contact.html`
    - *Parallel with steps 6-9, 11-12*

11. **About page** (`apps/web/src/pages/about.tsx`)  
    - Company information sections
    - Team or values display
    - Static content with responsive layout
    - Reference `static/about.html`
    - *Parallel with steps 6-10, 12*

12. **Checkout page** (`apps/web/src/pages/checkout.tsx`)  
    - Billing details form with validation (React Hook Form + Zod schema)
    - Order summary display
    - Payment method selection UI
    - Form submission to checkout endpoint
    - Success redirect or confirmation
    - Checkout form in `features/checkout/components/checkout-form.tsx`
    - Schema in `features/checkout/schemas/checkout-form.schema.ts`
    - Reference `static/checkout.html`
    - *Depends on steps 1, 2, 4, 5*

### Phase 3: Shared UI Components (Build as needed during Phase 2)

13. **Product card component** in `packages/ui/src/product-card/`  
    - Reusable card for product grid display
    - Image, title, price, discount badge
    - Hover effects matching Furniro design
    - *Build when implementing step 6 or 7*

14. **Additional shared components** as patterns emerge  
    - Only add to `packages/ui` when reused 2+ times across features
    - Examples: Breadcrumb, Pagination, QuantityInput, Badge
    - *Build incrementally during Phase 2*

### Phase 4: Testing (After core features complete)

15. **Unit tests for feature hooks and API functions**  
    - Test `features/products/hooks/use-products.ts`, `use-product-detail.ts`
    - Test `features/cart/hooks/use-cart.ts`
    - Test `features/contact/api/` and `features/checkout/api/`
    - Mock API responses with MSW or inline mocks
    - *Depends on Phase 2 completion*

16. **Component tests for page components**  
    - Test product card rendering and interactions
    - Test cart item controls (quantity, remove)
    - Test form validation and submission (Contact, Checkout)
    - Use React Testing Library queries and user-event
    - Target 70% coverage measured by Vitest
    - *Depends on Phase 2 completion*

17. **Integration tests for critical user flows**  
    - Add to cart → view cart → checkout flow
    - Product filtering and pagination
    - Form validation and error handling
    - *Depends on steps 15-16*

### Phase 5: Polish & Validation

18. **Responsive design review**  
    - Test all pages on mobile viewport (375px) and desktop (1440px)
    - Adjust Tailwind classes for proper breakpoints (sm:, md:, lg:)
    - Verify navigation menu mobile variant
    - *Depends on Phase 2 completion*

19. **Visual design alignment with static HTML**  
    - Compare each page to corresponding `static/*.html` file
    - Match colors (especially brand gold #b88e2f), spacing, typography
    - Verify image paths from `/images/...` render correctly
    - Aim for 70% visual similarity
    - *Depends on steps 6-12*

20. **Final validation checks**  
    - Run `pnpm lint` and fix all issues
    - Run `pnpm --filter @react-workshop/web typecheck` and fix type errors
    - Run `pnpm test` and verify 70%+ coverage
    - Run `pnpm build` and ensure successful production build
    - Test dev server and production preview
    - *Final step, depends on all previous*

---

## Relevant Files

### New files to create (21 core files + tests)

**Routing & App Structure:**
- `apps/web/src/app/router.tsx` — BrowserRouter with 7 route definitions using `createBrowserRouter` or Routes component
- `apps/web/src/app/providers.tsx` — QueryClientProvider wrapper extracted from main.tsx

**Pages (7):**
- `apps/web/src/pages/home.tsx` — Landing page with hero, categories, featured products
- `apps/web/src/pages/shop.tsx` — Product listing with filters and pagination
- `apps/web/src/pages/product-detail.tsx` — Single product view with add to cart
- `apps/web/src/pages/cart.tsx` — Shopping cart with line items and totals
- `apps/web/src/pages/contact.tsx` — Contact form
- `apps/web/src/pages/about.tsx` — About/company page
- `apps/web/src/pages/checkout.tsx` — Checkout form with billing details

**Shared Layout:**
- `apps/web/src/components/header.tsx` — Main navigation (reuse button/link patterns from static HTML)
- `apps/web/src/components/footer.tsx` — Site footer with links
- `apps/web/src/components/page-hero.tsx` — Breadcrumb banner component

**Features - Products:**
- `apps/web/src/features/products/api/get-products.ts` — Fetch products list
- `apps/web/src/features/products/api/get-product-detail.ts` — Fetch single product
- `apps/web/src/features/products/api/get-categories.ts` — Fetch category list
- `apps/web/src/features/products/hooks/use-products.ts` — TanStack Query hook wrapping get-products
- `apps/web/src/features/products/hooks/use-product-detail.ts` — Query hook for product detail
- `apps/web/src/features/products/hooks/use-product-filter.ts` — Filter state logic
- `apps/web/src/features/products/components/product-card.tsx` — Individual product display card
- `apps/web/src/features/products/components/product-grid.tsx` — Grid layout wrapper
- `apps/web/src/features/products/types.ts` — Product, Category TypeScript types

**Features - Cart:**
- `apps/web/src/features/cart/api/cart-api.ts` — GET cart, POST add, PATCH update, DELETE remove
- `apps/web/src/features/cart/hooks/use-cart.ts` — TanStack Query hook for cart state
- `apps/web/src/features/cart/components/cart-item.tsx` — Single cart line item with controls
- `apps/web/src/features/cart/components/cart-summary.tsx` — Subtotal, tax, total display
- `apps/web/src/features/cart/types.ts` — CartItem, Cart TypeScript types
- `apps/web/src/stores/cart-store.ts` — Zustand store for optimistic cart updates

**Features - Contact:**
- `apps/web/src/features/contact/api/submit-contact.ts` — POST contact form
- `apps/web/src/features/contact/components/contact-form.tsx` — React Hook Form integrated form
- `apps/web/src/features/contact/schemas/contact-form.schema.ts` — Zod schema for validation
- `apps/web/src/features/contact/types.ts` — ContactFormData type

**Features - Checkout:**
- `apps/web/src/features/checkout/api/submit-checkout.ts` — POST checkout
- `apps/web/src/features/checkout/components/checkout-form.tsx` — Billing form
- `apps/web/src/features/checkout/components/order-summary.tsx` — Order review display
- `apps/web/src/features/checkout/schemas/checkout-form.schema.ts` — Zod validation schema
- `apps/web/src/features/checkout/types.ts` — CheckoutFormData, CheckoutResponse types

**Shared UI (if reuse justifies):**
- `packages/ui/src/product-card/product-card.tsx` — May move from features if reused broadly
- `packages/ui/src/breadcrumb/breadcrumb.tsx` — Breadcrumb navigation component
- `packages/ui/src/pagination/pagination.tsx` — Pagination controls

### Files to modify

- `apps/web/src/main.tsx` — Replace App component with router setup
- `apps/web/src/api.ts` — Change baseURL to dummyjson, add all 11 endpoint functions and types
- `apps/web/src/app.tsx` — Delete or convert to layout component
- `apps/web/package.json` — Add react-router-dom and zustand dependencies
- `apps/web/vite.config.ts` — Verify path aliases for @/ imports if needed

---

## Verification

### Automated Checks (Run after each phase)
1. `pnpm --filter @react-workshop/web typecheck` — Zero TypeScript errors
2. `pnpm lint` — Zero ESLint warnings/errors
3. `pnpm test` — All tests pass with 70%+ coverage (check Vitest output)
4. `pnpm build` — Successful production build with no errors

### Manual QA (Before final sign-off)
1. Visit each page in browser: Home, Shop, Product Detail, Cart, Contact, About, Checkout
2. Test navigation between pages via Header links and CTAs
3. Add product to cart → view cart → update quantity → proceed to checkout → submit
4. Submit contact form and verify success message
5. Filter/search products on Shop page
6. Verify responsive layout at 375px (mobile) and 1440px (desktop) viewports
7. Compare visual appearance to `static/*.html` files — aim for 70% match on colors, spacing, typography
8. Check image loading from `/images/...` paths
9. Verify accessibility basics: form labels, button semantics, alt text on content images

### Coverage Target
- Vitest will report coverage percentage — must be ≥70%
- Focus test coverage on: hooks, API functions, form validation, cart actions, critical UI components

---

## Decisions & Scope

### Included
- All 7 required pages fully functional
- Client-side routing with React Router
- Server state via TanStack Query for all API calls
- Cart state via Zustand for optimistic UI
- Form handling with React Hook Form + Zod validation on Contact and Checkout
- Responsive Tailwind styling matching Furniro design system (#b88e2f gold, Poppins font)
- Comprehensive unit and component tests (70%+ coverage)
- Production build passing all quality gates

### Excluded (Out of scope)
- Authentication/login system (not in requirements)
- User account pages beyond passing criteria
- Wishlist functionality (shown in UI but not required)
- Search functionality (icon present but not specified)
- Blog post detail page (posts API exists but only blog listing needed if at all)
- Real payment processing (checkout is form submission only)
- Vercel deployment (marked optional in README)
- Storybook stories for new components (existing UI components have stories, new app components don't need them unless requested)

### Technology Choices
- **Routing:** React Router v7+ (latest stable, well-documented, industry standard)
- **Client State:** Zustand (lightweight, recommended in workshop for cart)
- **Validation:** Zod (already referenced in work-shop.md, pairs with React Hook Form)
- **Styling:** Tailwind utility classes matching static HTML patterns, no additional CSS modules
- **Testing:** Vitest + React Testing Library (already configured)

### Assumptions
- Static HTML files in `static/` are the source of truth for layout/structure when Figma unavailable
- API endpoints from README dummyjson URLs work as documented
- All images exist in `apps/web/public/images/` and can be referenced via `/images/...`
- Workshop conventions from work-shop.md apply: feature folders, separation of concerns, data-driven components
- "70% visual similarity" means matching colors, typography, spacing, and component arrangement — pixel-perfect not required
- Mobile responsive means functional and readable on 375px+ viewports, desktop optimized for 1440px

---

## Further Considerations

**1. Should we add MSW (Mock Service Worker) for API mocking during development?**  
   - **Recommendation:** Not essential if dummyjson endpoints are reliable. Add only if endpoints become flaky or team needs offline development. Start without it to minimize dependencies.

**2. Do we need a blog/posts feature beyond what's strictly required?**  
   - **Recommendation:** Check if "About" page should include blog post listings. If not specified in Figma/static HTML, omit. Focus on 7 core pages first.

**3. Should product cards go in packages/ui or features/products?**  
   - **Recommendation:** Start in `features/products/components/`. Move to `packages/ui` only if reused in 2+ unrelated features or explicitly needed for Storybook showcase.

**4. How to handle missing Zod dependency?**  
   - **Recommendation:** Add `zod` to `apps/web/package.json` dependencies (likely already in pnpm catalog). Used for Contact and Checkout form validation schemas.

**5. Coverage strategy for 70% threshold?**  
   - **Recommendation:** Focus on business logic (hooks, API functions, store actions), form validation, and critical UI interactions. Don't test trivial components or third-party library wrappers. Run `vitest --coverage` to monitor.
