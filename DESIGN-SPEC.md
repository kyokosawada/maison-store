# E-Commerce Storefront - Design Specification

## Concept

A minimal, elegant online storefront for a curated lifestyle/fashion brand. Think Mejuri meets Apple Store — product-focused, generous whitespace, restrained typography, and a premium feel. The design puts products center stage with a clean, uncluttered interface that feels luxurious without being ostentatious.

**Inspiration:** Mejuri, Aesop, Apple Store, Everlane, COS — brands that use minimalism as a luxury signal, letting product photography and whitespace do the heavy lifting.

---

## Color Palette

| Role | Color | Hex | Tailwind Config Key |
|------|-------|-----|---------------------|
| Background (Primary) | White | `#FFFFFF` | `bg-primary` |
| Background (Secondary) | Warm Gray | `#F7F5F3` | `bg-secondary` |
| Background (Tertiary) | Light Beige | `#EFEBE7` | `bg-tertiary` |
| Text (Primary) | Rich Black | `#1A1A1A` | `text-primary` |
| Text (Secondary) | Medium Gray | `#6B6B6B` | `text-secondary` |
| Text (Tertiary) | Light Gray | `#999999` | `text-tertiary` |
| Accent | Warm Black | `#2C2C2C` | `accent` |
| Accent (Hover) | Charcoal | `#404040` | `accent-hover` |
| Highlight | Soft Blush | `#E8D5C4` | `highlight` |
| Sale / Alert | Muted Terracotta | `#C27C5B` | `sale` |
| Success | Sage Green | `#7D9B76` | `success` |
| Border | Light Border | `#E5E2DF` | `border-default` |
| Border (Hover) | Medium Border | `#D1CCC7` | `border-hover` |
| Cart Badge | Black | `#1A1A1A` | `cart-badge` |

### Usage Guidelines
- The palette is intentionally muted and warm — no harsh pure grays
- Black is the only "color" — it's used for CTAs, accents, and emphasis
- Beige/warm gray backgrounds create visual sections without harsh dividers
- Terracotta is reserved for sale prices and alert badges only
- The overall feel should be warm neutral, not cold/sterile

---

## Typography

### Font Pairing
- **Headings / Brand:** [Libre Caslon Display](https://fonts.google.com/specimen/Libre+Caslon+Display) — Refined, elegant serif with beautiful curves
- **Body / UI:** [Inter](https://fonts.google.com/specimen/Inter) — Clean, modern sans-serif for product details and UI elements

### Scale

| Element | Font | Size (Desktop) | Size (Mobile) | Weight | Notes |
|---------|------|----------------|---------------|--------|-------|
| Hero Title | Libre Caslon Display | 56px / 3.5rem | 32px / 2rem | 400 | Always normal weight — the font's beauty is in its curves |
| Collection Title | Libre Caslon Display | 40px / 2.5rem | 28px / 1.75rem | 400 | |
| Section Title | Libre Caslon Display | 32px / 2rem | 24px / 1.5rem | 400 | |
| Product Name | Inter | 16px / 1rem | 15px / 0.9375rem | 500 | |
| Product Price | Inter | 16px / 1rem | 15px / 0.9375rem | 400 | |
| Sale Price | Inter | 16px / 1rem | 15px / 0.9375rem | 400 | Terracotta color |
| Original Price | Inter | 14px / 0.875rem | 13px / 0.8125rem | 400 | Line-through, gray |
| Body Text | Inter | 15px / 0.9375rem | 15px / 0.9375rem | 400 | Line height 1.7 |
| Button Text | Inter | 13px / 0.8125rem | 13px / 0.8125rem | 500 | Uppercase, tracking 0.1em |
| Nav Links | Inter | 13px / 0.8125rem | 15px / 0.9375rem | 400 | Uppercase, tracking 0.08em |
| Caption / Filter Label | Inter | 12px / 0.75rem | 12px / 0.75rem | 400 | Uppercase, tracking 0.08em |
| Badge Text | Inter | 11px / 0.6875rem | 11px / 0.6875rem | 500 | Uppercase |

### Typography Rules
- Libre Caslon Display is used ONLY for brand/editorial headings — never for UI
- All nav, buttons, labels, and filters are uppercase Inter with wide tracking
- Product names are title case, NOT uppercase
- Prices use tabular/monospaced figures if available
- Line height for body: 1.7; headings: 1.2
- Max paragraph width: 560px

---

## Layout Structure

### 1. Announcement Bar
- Slim bar at very top: Free shipping message, sale announcements
- Background: Rich Black (#1A1A1A), White text
- Height: ~36px
- Optional: Dismissible with X button

### 2. Navigation (Fixed/Sticky)
- Clean white bar, minimal
- Logo (left): Brand name in Libre Caslon Display
- Nav links (center): Shop, Collections, About, Journal
- Icons (right): Search (magnifier), Account (user), Cart (bag with item count badge)
- "Shop" has a mega-menu dropdown: Categories in columns with featured image
- Mobile: Slide-out drawer from left with categories
- Transitions to compact height on scroll

### 3. Hero Section
- Full-width lifestyle image (edge to edge)
- Height: 80vh desktop, 60vh mobile
- Minimal text overlay: Collection name in Libre Caslon Display + "Shop Now" CTA
- Text positioned bottom-left or centered
- Subtle gradient overlay for text legibility
- Optional: Slow crossfade between 2-3 hero images (8s interval)

### 4. Featured Collection
- Section title: "New Arrivals" or "The Spring Edit" in Libre Caslon Display, centered
- Subtitle: One line of description
- 4-column product grid (2 columns mobile)
- Each product card:
  - Product image (square or 3:4 aspect ratio)
  - Image swaps to alternate angle on hover
  - Product name (Inter, 500 weight)
  - Price below name
  - Optional: Color swatches (small circles)
- "View All" link below grid (text link with arrow)

### 5. Editorial / Story Banner
- Full-width split: Large image (60%) + text content (40%)
- Story about the brand, craftsmanship, materials
- Libre Caslon Display heading + Inter body text
- "Learn More" CTA
- Background: Warm gray (#F7F5F3)

### 6. Category Grid
- 2 or 3 columns of category cards
- Each card: Large image with category name overlay at bottom
- Categories like: "Rings", "Necklaces", "Earrings" (or whatever product types)
- Hover: Image zooms slightly, text stays sharp
- Equal height cards

### 7. Best Sellers
- Same layout as Featured Collection but different product set
- Section title: "Most Loved" or "Best Sellers"
- 4-column grid

### 8. Brand Values Strip
- Full-width, warm gray background
- 3-4 values in a row with icons:
  - "Free Shipping Over $75" (truck icon)
  - "Ethically Sourced" (leaf icon)
  - "14-Day Returns" (refresh icon)
  - "Secure Checkout" (lock icon)
- Clean icon + text layout, minimal styling

### 9. Instagram / Social Grid
- Section title: "Follow @brandname"
- Grid of 4-6 square images (from Instagram-style feed)
- Hover: Slight overlay with heart icon
- Optional: Link each image to Instagram

### 10. Newsletter
- Clean section with beige background
- Libre Caslon Display heading: "Stay in the Know"
- Email input + "Subscribe" button (black)
- Small privacy note below

### 11. Footer
- Background: Warm gray (#F7F5F3)
- 4-column layout:
  - **Shop:** All categories
  - **Help:** FAQ, Shipping, Returns, Size Guide, Contact
  - **About:** Our Story, Sustainability, Press
  - **Legal:** Privacy, Terms, Accessibility
- Bottom: Logo, copyright, payment method icons (Visa, Mastercard, etc.), social icons

---

## Key UI Components

### Product Card
- Clean, no border, generous padding
- Image: Square or 3:4, hover swaps to second image (crossfade 300ms)
- Product name: Inter 500, black
- Price: Inter 400, below name
- Optional color swatches: Small circles (14px), bordered, below price
- "Add to Bag" only appears on hover (slides up from bottom of card)
- Sale badge: Small terracotta label in top-left corner of image

### Buttons
- **Primary:** Black background (#1A1A1A), white text, uppercase, tracking wide. Hover: Charcoal (#404040). Rounded: none or 2px (sharp is more premium)
- **Secondary:** White background, black border (1px), black text. Hover: Black fill, white text
- **Text Link:** Black text + right arrow (→). Hover: Underline slides in
- All buttons: Height 48px, padding 24px horizontal

### Quick Add / Cart Drawer
- Slide-out drawer from right side
- White background, overlay on rest of page
- Line items: Image thumbnail, name, quantity selector, price, remove (X)
- Subtotal at bottom
- "Checkout" button (full-width, black)
- "Continue Shopping" text link

### Filters (Product Listing Page)
- Horizontal filter bar below hero/header
- Filter chips: Category, Size, Color, Price, Sort
- Each opens a dropdown panel
- Active filters shown as removable pills
- Mobile: "Filter" button opens full-screen filter overlay

### Size Selector
- Row of small boxes/chips for sizes (S, M, L, XL)
- Selected: Black fill, white text
- Out of stock: Diagonal line through, disabled
- Hover: Black border

### Quantity Selector
- Minimal - / count / + buttons
- Inline, small footprint

---

## Animation & Interaction Ideas

### Page Load
- Content fades in subtly (opacity 0 → 1, 400ms)
- No dramatic entrance — let the content speak

### Scroll Animations
- **Fade Up:** Subtle fade-up for section entries (translateY 15px, not dramatic)
- **Image Reveal:** Products and editorial images can use a wipe/reveal effect (clip-path)
- **Stagger:** Product grid items stagger in with 80ms delay
- **Parallax:** Editorial banner image has subtle parallax scroll

### Hover Effects
- **Product images:** Crossfade to second image (300ms ease)
- **Product cards:** "Add to Bag" button slides up from bottom
- **Category cards:** Image zooms 1.05, text remains static
- **Nav links:** Underline reveals (width from 0 to 100%)
- **Text links:** Arrow translates right 4px

### Cart Interactions
- **Add to cart:** Cart icon bounces briefly + badge count increments
- **Cart drawer:** Slides in from right (300ms ease-out)
- **Quantity change:** Number fades/transitions smoothly
- **Remove item:** Row slides out + height collapses

### Transitions
- Product hover image swap: `transition-opacity duration-300`
- Buttons: `transition-colors duration-200`
- Cart drawer: `transition-transform duration-300 ease-out`
- Filter panels: `transition-all duration-200`

### Special Effects
- Smooth scroll behavior globally
- Image loading: Use blur-up placeholder (Next.js Image supports this)
- Skeleton loading states for product grids while images load

---

## Image Direction

### Photography Style
- **Mood:** Clean, bright, airy — soft natural light, neutral backgrounds
- **Composition:** Products on white/light backgrounds, lifestyle shots with minimal props
- **Consistency:** All product images same aspect ratio, same lighting style

### Placeholder Sources (Unsplash search terms)
- `minimal product photography` — Clean product shots
- `jewelry flat lay` — Overhead product arrangements
- `fashion lifestyle minimal` — Lifestyle/editorial shots
- `linen texture beige` — Background textures
- `woman portrait fashion minimal` — Model shots for editorial
- `interior minimal design` — Lifestyle context shots

### Image Specifications
- Product images: Square (1:1) or 3:4 aspect ratio, white/neutral background
- Hero images: 16:9 landscape, edge-to-edge
- Category images: 4:3 or 1:1
- Editorial: Flexible aspect ratios
- All images: WebP format, use Next.js Image for optimization
- Product images need TWO versions: default + hover alternate

---

## Inspiration References

- **[Mejuri](https://mejuri.com)** — Minimal jewelry e-commerce, clean product focus, warm tones
- **[Aesop](https://aesop.com)** — Extreme minimalism, typography-driven, editorial quality
- **[Apple Store](https://apple.com/shop)** — Product-focused, generous whitespace, premium feel
- **[COS](https://cos.com)** — Fashion e-commerce, clean grid, editorial storytelling
- **[Everlane](https://everlane.com)** — Transparent, clean, product-first design
- **[Luminaire Co.](https://luminaire.com)** — Grid-based, high-end serif typography, sophisticated

---

## Technical Notes

- Use Next.js App Router for routing (product pages, collection pages, etc.)
- Product data can be static JSON/TypeScript arrays — no backend needed for portfolio
- Use Next.js Image component with blur placeholder for all product images
- Cart state managed with React context + useReducer (client-side only)
- Filters are client-side (filter a static product array)
- No real checkout — cart drawer and checkout page are UI-only
- Consider using CSS `scroll-snap` for horizontal product carousels if needed
- Implement image hover swap with two `<Image>` components and opacity transition
- Use `aspect-ratio` CSS property for consistent image containers
- Ensure product grid is responsive: 4 cols → 3 cols → 2 cols → 1 col
