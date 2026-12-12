# PRD: Update Hero Slide Quotes on Home Page

## Overview
Replace the three existing hero slide headline quotes in `src/pages/Home.tsx` (`TEXT_SETS`) with the updated copy provided by the user, preserving all existing layout, animations, shaders, subtitles, and styling (including the per-slide purple accent highlight).

## Task 1: Replace Hero Headline Quotes in `src/pages/Home.tsx`
- **Target File**: `src/pages/Home.tsx` (`TEXT_SETS` array, lines 34–50)
- **Changes**:
  - Slide 1 (`TEXT_SETS[0].title`): Replace `'Full-Service<br><span style="color:#7B2FBE">Digital&nbsp;</span>Marketing<br>& Creative Agency'` with `'Gen Z taste<br>with&nbsp;<span style="color:#7B2FBE">millennial</span><br>experience.'`
  - Slide 2 (`TEXT_SETS[1].title`): Replace `'Brands That<br><span style="color:#9D4EDD">Command&nbsp;</span>Attention<br><span style="color:#1a1418">& Drive Growth</span>'` with `'Your brand is<br>in&nbsp;<span style="color:#9D4EDD">right hands,</span><br><span style="color:#1a1418">Diva!</span>'`
  - Slide 3 (`TEXT_SETS[2].title`): Replace `'Engineered for<br><span style="color:#7B2FBE">Scale,&nbsp;</span>Tech<br>& Cultural Impact'` with `'You manage<br>business, we will<br>manage&nbsp;<span style="color:#7B2FBE">Socials!</span>'`
- **Constraints**:
  - Do not modify `badge`, `sub`, CSS animations, WebGL shader, or any other component or page.
  - Use `&nbsp;` before inline-block `<span>` boundaries so spaces do not collapse under `.hero-title__seg { display: inline-block }`.
- **Acceptance Criteria**:
  - Only the three `title` strings in `TEXT_SETS` in `src/pages/Home.tsx` are changed.
  - All three updated quotes render across 3 lines with the matching purple accent color.

## Task 2: Verify TypeScript Compilation and Production Build
- **Commands**:
  - `npx tsc --noEmit`
  - `npm run build`
- **Acceptance Criteria**:
  - TypeScript check exits with code 0 and no errors.
  - Vite production build succeeds cleanly with exit code 0.

## Task 3: Prepare Transparent Belvo Ventures Group Logo Asset
- **Source**: Uploaded company logo (`media_1796975941089_1b6680a0.png`, 1024x376 white wordmark on opaque black).
- **Target File**: `public/bvg-logo.png`
- **Implementation**:
  - Convert the black background to smooth anti-aliased transparency (preserving crisp `#FFFFFF` letterforms and "VENTURES GROUP" sub-wordmark) and trim excess outer padding.
- **Acceptance Criteria**:
  - `public/bvg-logo.png` exists, is a valid RGBA PNG with transparent background and crisp white wordmark.

## Task 4: Add Creative BVG Venture Lockup & One-Line Description on Home Page
- **Target File**: `src/pages/Home.tsx`
- **Implementation**:
  - Render a high-contrast obsidian-plum glassmorphic venture lockup below the hero subtitle, aligned with the hero grid (`maxWidth: "1400px"`).
  - Left side: `public/bvg-logo.png` inside a rich dark contrast badge/surface (`rgba(16, 10, 26, 0.88)` with subtle `#9D4EDD` border and glow) so the white logo pops cleanly against all 3 pastel shader states (lavender, pink, blue).
  - Adjacent right side: `"A VENTURE BY BELVO VENTURES GROUP (BVG)"` with refined violet/gold accenting on `(BVG)`.
  - Directly underneath: a concise one-line description of what this website is (`"An integrated creative, digital marketing & tech studio helping ambitious brands scale globally."`).
  - Responsive across desktop and mobile without overlapping the bottom-left ChatBot or slide dots.
- **Acceptance Criteria**:
  - Logo, `"A VENTURE BY BELVO VENTURES GROUP (BVG)"`, and the one-line description render cleanly with strong color contrast across all 3 hero slides.

## Task 5: Verify Build and Inspect Rendered Page
- **Commands**:
  - `npm run build`
  - `npx tsc --noEmit` (confirm zero errors in `src/pages/Home.tsx`)
- **Acceptance Criteria**:
  - Production build succeeds cleanly with exit code 0.

## Task 6: Refactor Hero Typography & Venture Lockup into Aligned React Components
- **Target Files**:
  - `src/components/HeroHeadline.tsx` (new)
  - `src/components/VentureSpotlight.tsx` (new)
  - `src/pages/Home.tsx` (updated)
- **Implementation**:
  - Preserve the existing WebGL shader canvas, color palettes, vignette overlay, and `TEXT_SETS` copy untouched.
  - Extract `HeroHeadline` using `framer-motion` (`AnimatePresence` + staggered line/segment transitions respecting reduced motion) for crisp, fluid slide-to-slide typography reveals.
  - Extract `VentureSpotlight` using `framer-motion` for the BVG logo (`public/bvg-logo.png`), adjacent `"A VENTURE BY BELVO VENTURES GROUP (BVG)"` lockup, and single-line description underneath, with subtle entrance animation, ambient glow, and hover sheen.
  - Arrange `Home.tsx` into a balanced responsive 2-column editorial grid (`lg:grid-cols-[minmax(0,1.25fr)_minmax(360px,490px)]`) so the left headline/subtitle and right BVG showcase harmonize across the viewport, and center the bottom slide indicator pills clear of the fixed bottom-left ChatBot icon.
## Task 7: Position BVG Venture Lockup Above Hero Headline
- **Target Files**:
  - `src/components/VentureSpotlight.tsx`
  - `src/components/HeroHeadline.tsx`
  - `src/pages/Home.tsx`
- **Implementation**:
  - Refine `VentureSpotlight` into a sleek horizontal obsidian-glass brand masthead (`px-5 py-3.5`, crisp `38px–42px` logo on the left, vertical gradient divider, `"A VENTURE BY BELVO VENTURES GROUP (BVG)"` adjacent on the right with the one-line description directly underneath) so it crowns the headline cleanly without pushing content off-screen.
  - Place `VentureSpotlight` directly above `HeroHeadline` in `Home.tsx`, left-aligned along a unified vertical editorial axis (`max-w-[920px]`), preserving the WebGL shader background and centered slide indicator pills.
## Task 8: Redesign Masthead to Box-Free Editorial Layout Above Headline
- **Target Files**:
  - `public/bvg-logo-dark.png` (new obsidian-ink `#161014` transparent PNG)
  - `src/components/VentureSpotlight.tsx`
  - `src/components/HeroHeadline.tsx`
  - `src/pages/Home.tsx`
- **Implementation**:
  - Create `public/bvg-logo-dark.png` from the uploaded company logo in `#161014` obsidian ink with anti-aliased alpha so it integrates directly onto the pastel silk WebGL canvas without needing a heavy dark box.
  - Redesign `VentureSpotlight` as a box-free editorial masthead: obsidian `belvo VENTURES GROUP` logo on the left, animated royal-purple vertical accent bar, `"A VENTURE BY BELVO VENTURES GROUP (BVG)"` adjacent on the right with `#7B2FBE` accent on `(BVG)`, the one-line studio summary directly underneath, and an animated horizontal hairline rule framing the hero headline below.
  - Restore monumental hero headline scale (`clamp(2.8rem, 6.8vw, 6.1rem)`) in `HeroHeadline` so the composition fills the viewport with balanced editorial authority.
## Task 9: Pair Compact Obsidian BVG Logo Crest with Box-Free Editorial Typography
- **Target Files**:
  - `src/components/VentureSpotlight.tsx`
- **Implementation**:
  - Render the authentic crisp white `public/bvg-logo.png` inside a compact, sculpted obsidian-plum crest (`bg-[#0f0918]`, `rounded-xl`, `px-4 py-2.5`, subtle violet hairline border, soft shadow, and diagonal hover sheen) so the uploaded company logo appears faithfully with high contrast.
  - Keep `"A VENTURE BY BELVO VENTURES GROUP (BVG)"` and the one-line studio description box-free directly on the silk canvas adjacent to the crest, separated by an animated royal-purple vertical accent bar and framed underneath by the kinetic hairline rule.
## Task 10: Integrate Complete Belvo Digital 20-Category Services Catalogue
- **Target Files**:
  - `src/content/servicesCatalogue.ts` (new)
  - `src/content/services.ts` (updated existing flagship definitions)
  - `src/sections/ServicesCatalogue.tsx` (new interactive 20-category catalogue + OUR PROMISE section)
  - `src/pages/Services.tsx` (updated hero copy, catalogue jump link, and integrated `<ServicesCatalogue />`)
- **Implementation**:
  - Create `src/content/servicesCatalogue.ts` with all 20 numbered service categories (`Social Media Management` through `Industry-Specific Marketing Solutions`), every listed service item, pillar categorization, and the `BELVO DIGITAL` / `OUR PROMISE` copy.
  - Enrich existing `src/content/services.ts` entries so keywords and deliverables reflect the expanded catalogue (including GEO/AEO, marketplace ecosystems like Amazon/Flipkart/Meesho/Myntra/AJIO/ONDC, GBP/Apple Business Connect/Bing Places/Justdial/IndiaMART, WhatsApp/Email/SMS, and AI-assisted production) while keeping `ServicesSection` intact.
  - Build `src/sections/ServicesCatalogue.tsx` featuring live keyword search, pillar filter tabs, 2-column numbered category cards with clean sub-grids of every deliverable, direct inquiry action scrolling to `#book-call`, and the `OUR PROMISE` / `BELVO DIGITAL` editorial showcase card.
  - Integrate `<ServicesCatalogue id="services-catalogue" />` in `src/pages/Services.tsx` and update hero metadata/copy to reflect Belvo Digital's 20 service categories.
## Task 11: Sync Sticky-Scroll ServicesSection & ServiceDialog with All Belvo Digital Verticals
- **Target Files**:
  - `src/content/services.ts`
  - `src/sections/ServicesSection.tsx`
  - `src/components/ServiceDialog.tsx`
- **Implementation**:
  - Expand `serviceDefinitions` in `src/content/services.ts` to include every Belvo Digital vertical not yet represented in the sticky-scroll showcase (Google & Business Profile Management, Photography & Visual Production, Content Writing & Copywriting, Corporate & Business Creative Services, Events & Experiential Marketing, Online Reputation & Brand Management, Marketing Strategy & Consultancy, and Industry-Specific Marketing Solutions) while retaining existing Mobile App Development and Custom Software Solutions.
  - Link each `ServiceItem` to its matching `SERVICES_CATALOGUE` category IDs (`catalogueCategoryIds`) so `ServiceDialog` displays the complete, exact Belvo Digital deliverable list when a user clicks "Explore Service".
  - Upgrade `ServicesSection.tsx` to display the Pillar pill alongside the `XX / YY` counter, tune sticky scroll cadence (`36vh` per slide) for smooth navigation across all items, and handle longer titles cleanly.
## Task 12: Generate 7 Unique Illustrations for All ServicesSection Verticals
- **Target Files**:
  - `public/ServicesImages/gbp.png`
  - `public/ServicesImages/strategy.png`
  - `public/ServicesImages/industries.png`
  - `public/ServicesImages/corporate.png`
  - `public/ServicesImages/copywriting.png`
  - `public/ServicesImages/reputation.png`
  - `public/ServicesImages/events.png`
  - `src/content/services.ts`
- **Implementation**:
  - Generate 7 custom purple-and-white 3D/isometric editorial illustrations matching the existing `public/ServicesImages/` style so all 22 verticals in `ServicesSection` have a unique image aligned with its headline.
  - Update the 7 duplicated `image` paths in `src/content/services.ts`.
## Task 13: Wire WhatsApp Enquiry Redirect (`+91 89284 66820`) Across All Enquiry Touchpoints
- **Target Files**:
  - `src/lib/contact.ts`
  - `src/sections/ServicesCatalogue.tsx`
  - `src/components/ServiceDialog.tsx`
  - `src/pages/Services.tsx`
  - `src/sections/BookACall.tsx`
- **Implementation**:
  - Set `founderWhatsappNumber: "+918928466820"` in `src/lib/contact.ts`, export `WHATSAPP_DISPLAY_NUMBER` (`"+91 89284 66820"`) and `buildServiceWhatsAppUrl(topic, summary?, highlights?)` so every enquiry action generates a clean pre-filled `https://wa.me/918928466820?text=...` URL tailored to the selected category, service, or package.
  - Update `ServicesCatalogue.tsx` card footer (`Enquire via WhatsApp • 8928466820`) and `OUR PROMISE` CTA so clicking opens WhatsApp with an automatic contextual message about that specific catalogue category (its title, general overview, and top capabilities).
  - Update `ServiceDialog.tsx`, `Services.tsx` (packages & bottom CTA), and `BookACall.tsx` to surface `+91 89284 66820` (`8928466820`) and redirect enquiries directly to WhatsApp with contextual pre-filled messages (plus fix `#book-a-call` scroll targets).
## Task 14: Update Upcoming Event Dates to February and March
- **Target Files**:
  - `src/lib/events.ts`
  - `src/lib/chatbot-knowledge.ts`
- **Implementation**:
  - Update `EVENTS` dates in `src/lib/events.ts`:
    - `React Free Webinar`: `"15 Feb"` (replacing `"Tomorrow"`)
    - `Flutter Workshop`: `"28 Feb"` (replacing `"Next Sunday"`)
    - `Founders Meet-up`: `"15 March"` (replacing `"15 July"`)
  - Sync the corresponding event date text in `src/lib/chatbot-knowledge.ts` so chatbot replies match the Events page.
- **Acceptance Criteria**:
  - All event cards on `/events` and upcoming event sections display the updated February/March dates.
  - `npm run build` passes and `npm run dev` serves the site on `http://localhost:5173/`.
