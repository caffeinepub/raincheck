# Specification

## Summary
**Goal:** Rebuild the RainCheck Gen Z rainwear storefront landing page UI with a “Weather App meets Streetwear” aesthetic using React + TypeScript and Tailwind (sky/indigo/yellow), including key landing sections and static local images.

**Planned changes:**
- Create a single landing page with rounded, card-based styling and rounded sans-serif typography.
- Add a floating pill-shaped navbar with RainCheck icon + wordmark, three nav links, and a cart icon with a numeric badge.
- Build a hero section with a subtle animated blue-to-white gradient, specified headline/sub-headline text, a “Shop Essentials” rounded CTA, and a right-side visual using a local generated image.
- Add “The Custom Lab” section titled “Make It Yours (Custom Print)” showing three presentational steps with Lucide icons.
- Add a 4-tile bento category grid with the specified category names, CTAs, and local generated images (including “Shop Now” + image for “Transparent Aesthetic”).
- Add a horizontally scrollable row of product cards (umbrellas, raincoats, custom printing service) each showing name, category, sample price, and an “Add to Cart” button (UI only).
- Use Lucide React icons consistently across navbar/logo/cart and step indicators.
- Place and reference generated static images under `frontend/public/assets/generated` (no backend image serving).

**User-visible outcome:** Users can view a polished RainCheck landing page with a floating navbar, animated hero, custom lab steps, clickable-looking category tiles with images, and a scrollable product row with “Add to Cart” buttons (UI only).
