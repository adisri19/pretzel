# Pretzel

**An interactive, narrative-driven web storefront engineered with zero CSS utility frameworks, multi-stage scroll choreography, procedural vector masking, kinematic SVG character rigs, and static-first Next.js 14 delivery.**

Pretzel treats the browser viewport as a continuous atmospheric canvas rather than a disconnected grid of cards. From an initial quilted reveal curtain through eight uninterrupted surface temperature zones—morning cream, butter gold, sunset ochre, burnt dusk, starlit plum, and deep timber night—the interface orchestrates variable typography, hand-authored SVG geometry, 3D perspective transforms, and native top-layer `<dialog>` primitives into a cohesive, tactile experience.

---

## Table of Contents

1. [Executive Summary & Engineering Goals](#executive-summary--engineering-goals)
2. [System Architecture & Runtime Topology](#system-architecture--runtime-topology)
3. [Chromatic Surface Engine & Design Token Taxonomy](#chromatic-surface-engine--design-token-taxonomy)
4. [Variable Font Parametric Axis Engineering](#variable-font-parametric-axis-engineering)
5. [Zero-Utility Styling & CSS Module Architecture](#zero-utility-styling--css-module-architecture)
6. [Multi-Rig Vector Kinematics Engine](#multi-rig-vector-kinematics-engine)
7. [Scroll-Linked Choreography & 3D Perspective Physics](#scroll-linked-choreography--3d-perspective-physics)
8. [Procedural SVG Geometry, Masking & Paper Physics](#procedural-svg-geometry-masking--paper-physics)
9. [Interactive Modules & Client State Machines](#interactive-modules--client-state-machines)
10. [Native Top-Layer Primitives & Modal Semantics](#native-top-layer-primitives--modal-semantics)
11. [Typed Data Contracts & Static Dataset Architecture](#typed-data-contracts--static-dataset-architecture)
12. [Route Topology & Static-First SSG Pipeline](#route-topology--static-first-ssg-pipeline)
13. [Media Pipeline, LCP Discipline & Self-Contained Assets](#media-pipeline-lcp-discipline--self-contained-assets)
14. [Browser Compositor Budget & Runtime Performance](#browser-compositor-budget--runtime-performance)
15. [Accessibility (WCAG) & Motion Inclusivity](#accessibility-wcag--motion-inclusivity)
16. [Project Structure](#project-structure)
17. [Getting Started & Verification Workflows](#getting-started--verification-workflows)

---

## Executive Summary & Engineering Goals

Modern editorial storefronts frequently trade tactile craft for generic component libraries, heavy runtime animation engines, or fragmented utility-class stylesheets. Pretzel demonstrates that high-craft interactive storytelling can be delivered using pure web-platform primitives and strict static compilation:

- **Zero External UI Dependencies**: Every interactive control—including full-screen mobile navigation, multi-item gallery lightboxes, accordion boards, and 3D perspective portals—is built directly on native HTML5 (`<dialog>`, `<video>`, `<details>`/ARIA regions), CSS Modules, and vanilla TypeScript.
- **Zero Utility-CSS Runtime**: No Tailwind compiler, no PostCSS utility generation, and no runtime CSS-in-JS injection. All layout geometry, fluid scaling, and custom keyframes resolve natively through `app/globals.css` and co-located `*.module.css` files.
- **Continuous Narrative Canvas**: Eight sequential chapters flow across a single vertical axis without jarring theme switches, bound together by scalloped vector seams, directional mascot choreography, and diurnal sky interpolation.
- **Static-First Delivery**: All **52 routes** compile ahead of time (`generateStaticParams` + static App Router segments), delivering instant first-byte HTML, complete OpenGraph/JSON-LD metadata, and deterministic hydration.

---

## System Architecture & Runtime Topology

Pretzel separates build-time static generation from lightweight, GPU-composited client choreography. All catalog datasets, editorial copy, FAQ entries, and gallery collections compile into static HTML and React Server Component (RSC) payloads at build time, while focused client islands manage scroll-linked transforms, intersection observers, SVG kinematic states, and native modal dialogs.

```mermaid
flowchart TB
  subgraph Build["Build-Time Static Generation (Next.js 14 App Router)"]
    Datasets["Typed Static Datasets\n(Catalog / Archive / Gallery / FAQ / Trust)"]
    SSG["Static & SSG Route Compiler\n(generateStaticParams -> 52 Routes)"]
    MediaOpt["Image & Video Asset Pipeline\n(next/image AVIF/WebP + Inline MP4)"]
    Datasets --> SSG
    MediaOpt --> SSG
  end

  subgraph Runtime["Client Runtime Islands (Zero Utility CSS / Zero UI Libs)"]
    Scroll["Scroll & Intersection Engine\n(rAF + Hysteresis + IO Observers)"]
    Surface["Chromatic Surface Controller\n(--sky-top / --sky-bottom / data-tone)"]
    Pin["Pinned Horizontal Track\n(translate3d + floor parallax)"]
    Rig["Vector Kinematics Rig\n(Single SVG Graph + 6 CSS Poses)"]
    TopLayer["Native Top-Layer UI\n(<dialog>.showModal + closedby=any)"]
    Scroll --> Surface
    Scroll --> Pin
    Scroll --> Rig
  end

  SSG --> Runtime
```

### Server vs. Client Boundary Discipline

| Layer | Execution Context | Responsibilities |
| --- | --- | --- |
| **Root Shell & Metadata** | Server Component | Variable font preloading, `JSON-LD` structured metadata, skip-to-content landmark, persistent header/footer framing |
| **Route Entry Pages** | Server Component | Static dataset resolution, `generateStaticParams` enumeration, OpenGraph tag synthesis |
| **Scroll & Pin Controllers** | Client Island | `requestAnimationFrame` scroll progress math, `IntersectionObserver` reveal batching, hysteresis header visibility |
| **Interactive Simulators** | Client Island | 3-step handheld device simulator, inline `<video>` controls, corkboard live search filtering, 3D inquiry postbox |
| **Top-Layer Modals** | Client Island | Native `<dialog>.showModal()` lifecycle, keyboard stepping (`Escape`, `ArrowLeft`, `ArrowRight`), focus restoration |

---

## Chromatic Surface Engine & Design Token Taxonomy

Pages do not switch themes arbitrarily; vertical scroll maps to a deliberate chromatic arc representing a full diurnal cycle from dawn to midnight. Every surface inherits its background gradient, ink contrast, and border opacity from semantic CSS custom properties scoped to `[data-tone="light"]` and `[data-tone="dark"]`.

### 1. Core Surface Palette

| Token | Hex Value | Luminance Role | Primary Usage |
| --- | --- | --- | --- |
| `--milk` | `#fffdf8` | High-key warm white | Primary canvas, sticky header surface, light-on-dark typography |
| `--honey` | `#fff1d8` | Soft morning cream | Hero lower gradient stop, mobile navigation drawer backdrop |
| `--butter` | `#fbe3b4` | Pale golden fill | Intro reveal curtain, quilted divider ledge, hallway lower gradient |
| `--toffee` | `#e4a352` | Mid warm amber | Secondary rig limbs, expressive wavy underline strokes |
| `--caramel` | `#f2be6b` | Golden primary | Character rig torso fill, tail silhouette, street-lamp glow |
| `--cocoa` | `#2a170e` | Deep espresso ink | Primary body copy, vector outlines, primary CTAs, midnight footer |
| `--choc` | `#5a3a28` | Medium roast brown | Portal door leaf color variant I |
| `--rust` | `#a24a1a` | Burnt terracotta | Collar accent, portal variant II, distressed rubber-stamp ink |
| `--sienna` | `#b8644a` | Warm sienna | Portal door leaf color variant III |
| `--bronze` | `#d4893f` | Amber-bronze | Portal door leaf color variant IV |
| `--walnut` | `#7a4a2e` | Deep walnut | Portal door leaf color variant V |
| `--maplewood` | `#c2622b` | Warm maple | Secondary passport seal ink variant |
| `--forest` | `#1f6b45` | Botanical green | Verification & inspection seal ink |

### 2. Diurnal Sky Gradients

```mermaid
flowchart LR
  Dawn["Zone I: Dawn Entry\n#fffdf8 -> #fff1d8\n(data-tone: light)"] --> Hall["Zone II: Golden Hallway\n#fff1d8 -> #fbe3b4\n(data-tone: light)"]
  Hall --> Dusk["Zone III: Sunset Wall\n#a65a30 -> #4d2b19\n(data-tone: dark)"]
  Dusk --> Night["Zone IV: Midnight Archive\n#4d2b19 -> #2f1a10\n(data-tone: dark)"]
```

| Scene Zone | Top Gradient Stop | Bottom Gradient Stop | Contrast Tone | Narrative Function |
| --- | --- | --- | --- | --- |
| **Zone I — Dawn Entry** | `--sky-hero-top` (`#fffdf8`) | `--sky-hero-bottom` (`#fff1d8`) | `light` (`#2a170e`) | Opening statement, quilted lineup, and primary CTAs |
| **Zone II — Golden Hallway** | `--sky-meet-top` (`#fff1d8`) | `--sky-meet-bottom` (`#fbe3b4`) | `light` (`#2a170e`) | Sticky horizontal track with 3D perspective doorways |
| **Zone III — Sunset Wall** | `--sky-dusk-top` (`#a65a30`) | `--sky-dusk-bottom` (`#4d2b19`) | `dark` (`#fffdf8`) | Masonry memory wall, serrated tape overlays, and lightbox |
| **Zone IV — Midnight Archive** | `--sky-night-top` (`#4d2b19`) | `--sky-night-bottom` (`#2f1a10`) | `dark` (`#fffdf8`) | Twinkling starfield, interactive FAQ accordion, and horizon footer |

### 3. Semantic Ink, Tape & Action Tokens

```css
:root {
  /* Foreground & Muted Ink Hierarchy */
  --ink: #2a170e;
  --ink-soft: rgba(42, 23, 14, 0.55);
  --ink-light: rgba(42, 23, 14, 0.35);

  /* Tactile Adhesive Tape Swatches */
  --tape-gold: #f6d79a;
  --tape-blush: #f9cdbf;
  --tape-blue: #cfe5f6;
  --tape-cream: #e9dcc4;

  /* Interactive Button Surfaces */
  --btn-primary-bg: #2a170e;
  --btn-primary-text: #fffdf8;
  --btn-whatsapp-bg: #25d366;
  --btn-whatsapp-text: #ffffff;
  --btn-ghost-border: #2a170e;
  --btn-ghost-text: #2a170e;

  /* Nocturnal Accents */
  --star-color: #fff1d8;
  --lamp-yellow: #f2be6b;
}
```

When a section declares `[data-tone="dark"]`, local tokens automatically invert ink contrast to `#fffdf8`, soften secondary copy to translucent cream (`rgba(255, 253, 248, 0.72)`), and shift `:focus-visible` ring hues so keyboard focus indicators remain high-contrast across burnt sienna and deep timber backgrounds.

---

## Variable Font Parametric Axis Engineering

Typography is loaded via `next/font/google` with zero render-blocking external stylesheet requests and bound to CSS custom properties in the root layout:

| Role | Family | Parametric Axes & Calibration | Visual Purpose |
| --- | --- | --- | --- |
| **Display (`--font-display`)** | `Fraunces` | `SOFT: 100`, `WONK: 1`, `opsz: 144`, weights `400–900` | Expressive organic terminals for hero headlines, section titles, and chapter markers |
| **Body & UI (`--font-sans`)** | `Figtree` | Geometric grotesque, weights `400–700` | High-legibility UI controls, specifications, metadata chips, and long-form answers |
| **Annotations (`--font-hand`)** | `Shantell Sans` | `INFM: 60`, `BNCE: 30`, weights `400–700` | Handwritten margin notes, angled availability tags, polaroid captions, and stamp dates |

### Fluid Scale & Optical Tracking Rules

Headings scale smoothly across mobile (`375px`) to widescreen (`1440px+`) viewports via `clamp()` expressions rather than abrupt media-query jumps:

```css
/* Hero Display Calibration */
.heroTitle {
  font-family: var(--font-display);
  font-size: clamp(2.35rem, 5.4vw, 4.4rem);
  line-height: 1.04;
  letter-spacing: -0.025em;
  font-variation-settings: "SOFT" 100, "WONK" 1, "opsz" 144;
}

/* Section Heading Calibration */
.sectionTitle {
  font-family: var(--font-display);
  font-size: clamp(1.85rem, 3.6vw, 3rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

/* Margin Note & Tag Calibration */
.handNote {
  font-family: var(--font-hand);
  font-size: clamp(0.95rem, 1.4vw, 1.15rem);
  font-variation-settings: "INFM" 60, "BNCE" 30;
}
```

---

## Zero-Utility Styling & CSS Module Architecture

Instead of shipping megabytes of utility classes or runtime CSS-in-JS parsers, Pretzel uses a strict two-tier styling hierarchy:

1. **Global Design Layer (`app/globals.css`)**:
   - Box-sizing normalization and semantic document defaults.
   - Root design tokens (colors, shadows, radii, z-index tiers, spring motion curves).
   - Shared keyframe library (breathing, tail wagging, stochastic blinks, footprint cadence, star twinkle, bounce-in, envelope fold).
   - Custom vector pointer sprites (`cursor: url(...)`) for default hover and active press states on interactive controls.
   - Global reduced-motion overrides (`@media (prefers-reduced-motion: reduce)`).
2. **Component & Route Modules (`*.module.css`)**:
   - Co-located CSS Modules for every component and route view, guaranteeing zero selector collision and automatic dead-code elimination by Next.js / SWC.
   - Layout primitives rely on CSS Grid (`12-column` editorial tracks on desktop, single-column stack on mobile), CSS Flexbox, `aspect-ratio` containers, and `clamp()` spacing.

### Custom Vector Pointer Architecture
Interactive elements swap cursor sprites cleanly between idle hover and active pointer-down states using bundled vector assets in `public/cursor/`, reinforcing tactile feedback without JavaScript cursor-tracking overlays that lag behind native pointer refresh rates.

---

## Multi-Rig Vector Kinematics Engine

The recurring character rig is constructed from **one unified inline `<svg viewBox="0 0 300 240">` geometry graph**. Rather than swapping separate illustrations or embedding heavy external Lottie/Rive runtimes, every anatomical element is tagged with semantic `data-p` attributes controlled via CSS transforms and state selectors.

### 1. Anatomical Node Graph

```text
svg[viewBox="0 0 300 240"]
├── [data-p="shadow"]      # Ground contact ellipse (scales inversely with jump height)
└── [data-p="root"]        # Master torso & vertical bounce origin
    ├── [data-p="tail"]    # Articulated tail pivot (continuous wag oscillation)
    ├── [data-p="haunch"]  # Rear leg cluster
    ├── [data-p="body"]    # Primary caramel torso & rust collar band
    ├── [data-p="frontL"]  # Front left limb pivot
    ├── [data-p="frontR"]  # Front right limb pivot
    ├── [data-p="ledge"]   # Foreground paw rest for "peek" pose
    └── [data-p="head"]    # Cranium pivot (independent tilt & nod)
        ├── [data-p="earL"] / [data-p="earR"]   # Spring-eased ear perk pivots
        ├── [data-p="open"] / [data-p="shut"]   # Blink state eye geometry
        ├── [data-p="happy"]                    # Arced excited eye state
        ├── [data-p="mouth"] / [data-p="tongue"]# Expression & panting toggle
        └── [data-p="blush"]                    # Cheek accent circles
```

### 2. Six-State Kinematic Pose Matrix

| Pose | Trigger Context | Kinematic Transformation |
| --- | --- | --- |
| `run` | Intro curtain & active transit | Alternating limb stride offsets, forward torso lean (`-4deg`), elevated shadow scale |
| `peek` | Hero quilt ledge & section edges | Foreground paws anchored on `[data-p="ledge"]`, lower torso masked cleanly behind divider |
| `sit` | Trust ledger & calm editorial beats | Compact haunch tuck, upright spine, steady ambient breathing |
| `tilt` | Night sky FAQ section | `[data-p="head"]` rotated `12deg` in curious inquiry, asymmetric ear perk |
| `snug` | Dusk & cozy resting transitions | Lowered center of mass, soft eye state, slowed breath cadence |
| `bow` | Horizon footer & farewell | Playful front-limb bow with elevated tail wag |

### 3. State Machine & Autonomous Timing

```mermaid
stateDiagram-v2
  [*] --> AmbientIdle
  AmbientIdle --> BlinkFlash : Stochastic Timer (2.4s - 5.8s)
  BlinkFlash --> AmbientIdle : 140ms Eyelid Restore
  AmbientIdle --> ExcitedJump : Pointer Hover / Portal Click
  ExcitedJump --> BubbleCycle : Spring Ear Perk + Heart Spawn
  BubbleCycle --> AmbientIdle : 1.8s Cooldown
```

- **Breathing Cycle**: Subtle `scaleY(1)` ↔ `scaleY(1.028)` torso oscillation on a `3.2s` `ease-in-out` loop anchored at the bottom center of `[data-p="body"]`.
- **Continuous Tail Wag**: Alternating `rotate(-12deg)` ↔ `rotate(14deg)` around the tail root pivot (`transform-origin` locked at body attachment).
- **Stochastic Eye Blinks**: Randomized timer intervals briefly toggle `[data-p="open"]` visibility off and `[data-p="shut"]` on for `140ms`, avoiding robotic periodic blinking.
- **Interactive Feedback**: Hovering or clicking portal doorway cards or the rig itself triggers spring-eased ear perks (`cubic-bezier(0.34, 1.56, 0.64, 1)`), happy vertical hops, contextual speech bubble cycling, and upward-drifting particle hearts.

---

## Scroll-Linked Choreography & 3D Perspective Physics

### 1. Sticky Horizontal Pinned Hallway (`MeetSection`)
On desktop viewports (`>= 900px`), a tall scroll container (`[data-pin-range]`) houses a `position: sticky; top: 0` viewport frame. As the user scrolls vertically through the pin range:

1. Normalized progress $p \in [0, 1]$ is computed inside a `requestAnimationFrame` loop:
   $$p = \text{clamp}\left(\frac{-\text{rect.top}}{\text{rect.height} - \text{window.innerHeight}}, 0, 1\right)$$
2. Horizontal track displacement maps linearly to total horizontal overflow width:
   $$\text{trackX} = -p \times (\text{trackScrollWidth} - \text{viewportWidth})$$
   Applied directly via `transform: translate3d(trackX, 0, 0)`.
3. A floor-tile pattern beneath the doorways receives a counter-scaled `--floor-x` CSS variable, creating crisp depth parallax between foreground cards and hallway floorboards.
4. Each doorway card reads its horizontal distance from the viewport focal zone and progressively interpolates its 3D leaf rotation, smoothly opening as it enters view.
5. On compact/mobile viewports, the pinned container gracefully degrades into a native touch-friendly horizontal/vertical scroll flow without trapping vertical scroll.

### 2. 3D Perspective Doorway Leaves
Each showcase card is modeled as a physical portal frame:
- **Perspective Context**: Outer frame applies `perspective: 1100px` with `transform-style: preserve-3d`.
- **Hinge Axis**: The solid painted door leaf (spanning `--choc`, `--rust`, `--sienna`, `--bronze`, and `--walnut` variants) pivots from `transform-origin: left center`.
- **Hover & Focus Swing**: Interacting with a card swings the leaf open to `rotateY(-60deg)` (or up to `78deg` under full scroll reveal), exposing the high-resolution portrait, brass handle detail, and an angled handwritten availability tag inside the recess.

### 3. Hysteresis-Guarded Scroll Direction (`useScrollDirection`)
The sticky top navigation tracks scroll direction (`up` | `down`) with a pixel-delta hysteresis threshold to prevent micro-jitter from toggling header visibility on trackpad momentum scrolls, while preserving unobstructed access whenever the mobile dialog or skip-link is focused.

---

## Procedural SVG Geometry, Masking & Paper Physics

Every decorative surface texture is generated natively in the browser using SVG primitives—zero external texture PNGs required:

### 1. Scalloped Hem Borders (`ScallopEdge`)
Between adjacent chromatic zones (such as the header hem, intro curtain bottom, and quilted hero ledge), a repeating `<svg>` arc pattern seamlessly stitches top and bottom fills together so transitions read like cut fabric or layered paper rather than hard horizontal CSS rules.

### 2. Distressed Rubber-Stamp Ink (`TrustBook`)
The four verification seals inside the two-column ledger achieve authentic ink-on-paper grain without bitmap overlays:
- An inline `<filter>` chains `<feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3">` with `<feDisplacementMap>` / alpha masking.
- Combined with `mix-blend-mode: multiply` over the `--butter` / `--milk` ledger surface, stamp ink (`--rust`, `--maplewood`, `--forest`, `--cocoa`) bleeds organically into the underlying paper tone.

### 3. Procedural Bézier Blob Portraiture
Catalog index cards clip photography inside custom organic Bézier `<clipPath>` silhouettes:
- A synchronized double-stroked SVG outline traces the perimeter using `stroke-dasharray` and `stroke-dashoffset`, animating a hand-drawn ink reveal when entering the viewport.
- Surrounding margin doodles (stars, underlines, arrows) scale and rotate subtly on pointer hover.

### 4. Polaroid Masonry & Serrated Tape (`PhotoWall`)
Customer story walls combine multi-column CSS masonry with physical print details:
- Each frame receives a deterministic pseudo-random rotation (`-4deg` to `+4deg`) and a translucent SVG serrated tape strip (`--tape-gold`, `--tape-blush`, `--tape-blue`, `--tape-cream`) anchored along the top edge.
- Intersection-triggered bounce-in animations stagger frame entry without blocking initial paint.

### 5. Interactive Mail Dispatch (`ContactForm`)
Submitting the mad-libs style inquiry letter triggers a multi-stage CSS 3D sequence:
1. The letter folds along an X-axis perspective hinge (`rotateX`) into a compact envelope.
2. The envelope drops smoothly into a rising vector postbox silhouette.
3. The postbox flag pivots upward while an ARIA live region announces dispatch confirmation.

---

## Interactive Modules & Client State Machines

### 1. Fullscreen Intro Curtain (`IntroCurtain`)
- Renders a warm `--butter` (`#fbe3b4`) scalloped veil across the initial viewport with animated footprint cadence.
- Automatically slides upward out of view after `1.5s` without blocking underlying SSR content from indexing or hydrating.
- Respects `prefers-reduced-motion` by bypassing the curtain sweep immediately.

### 2. Split Sticky Simulator (`ChatJourney`)
- A two-column narrative walkthrough where scrolling through numbered editorial milestones on the left synchronizes an interactive, tilted handheld device frame on the right.
- Users can also click milestone chips directly to inspect step transitions, photo grids, typing-indicator pulses, and inline portrait `<video>` playback controls.

### 3. Corkboard FAQ & Real-Time Search Highlighting (`FaqClient`)
- Renders questions as pinned notes on a framed corkboard layout.
- Live search input filters entries in real time and wraps matching query substrings in highlighted `<mark>` spans without mutating underlying static data.
- Smooth CSS grid-row / max-height accordion transitions ensure crisp expand/collapse physics.

---

## Native Top-Layer Primitives & Modal Semantics

Both the full-screen mobile navigation drawer (`Header`) and the multi-item gallery viewer (`PolaroidLightbox`) use **native HTML `<dialog>` elements** via `.showModal()`—eliminating third-party modal portals, focus-trap libraries, and z-index conflicts:

| Primitive | Native API Behavior | Implementation Detail |
| --- | --- | --- |
| **Top-Layer Promotion** | `dialog.showModal()` | Elevates modal directly into browser top layer above all stacking contexts |
| **Light Dismiss** | `closedby="any"` + bounds check | Combines modern native backdrop close with pointer-bounds fallback listener |
| **Display Scoping** | `dialog[open] { display: flex }` | Keeps closed dialogs hidden via user-agent stylesheet without JS class toggles |
| **Scroll Containment** | `overscroll-behavior: contain` | Applied to both `dialog:modal` and `::backdrop` to stop background scroll bleed |
| **Keyboard Control** | `Escape`, `ArrowLeft`, `ArrowRight` | Supports item stepping in gallery lightbox and automatic focus restoration on close |

---

## Typed Data Contracts & Static Dataset Architecture

All domain content is modeled with strict TypeScript interfaces inside `data/` so build-time static generation validates every route, asset path, and metadata block:

```typescript
// Representative Catalog Entry Contract
export interface CatalogEntry {
  slug: string;
  title: string;
  category: string;
  status: 'available' | 'archived';
  accentColor: 'choc' | 'rust' | 'sienna' | 'bronze' | 'walnut';
  coverImage: string;
  galleryImages: string[];
  motionClip?: string;
  traits: string[];
  story: string;
}

// Representative Memory Wall Contract
export interface GalleryFrame {
  id: string;
  image: string;
  caption: string;
  location: string;
  tapeTone: 'gold' | 'blush' | 'blue' | 'cream';
  tiltDeg: number;
}
```

Separating typed datasets from presentation components ensures:
- Zero hardcoded copy duplicated across route files.
- Compile-time verification that every dynamic detail route (`42` SSG entries) resolves valid image/video media paths and SEO metadata.

---

## Route Topology & Static-First SSG Pipeline

All **52 routes** pre-render cleanly at build time via Next.js App Router:

| Route Group | Render Mode | Count | Architectural Responsibility |
| --- | --- | --- | --- |
| **Primary Canvas (`/`)** | Static | `1` | 8-scene primary narrative canvas, JSON-LD structured data, all core interactive islands |
| **Catalog Index** | Static | `1` | Filterable showcase grid with procedural SVG blob masks and ink-stroke reveals |
| **Detail Storybooks (`[slug]`)** | SSG (`generateStaticParams`) | `42` | Dynamic storybook detail view, left scroll bookmark ribbon, inline `.mp4` clips |
| **Archive Tickets** | Static | `1` | Boarding-pass archive grid (`27` entries) with perforated ticket styling and tear reveals |
| **Memory Wall** | Static | `1` | 64-item CSS masonry wall, serrated tape accents, and native `<dialog>` lightbox |
| **Process Guide** | Static | `1` | Stamp icon seals, 12-column skyline timeline, and structured overview |
| **Corkboard FAQ** | Static | `1` | Corkboard accordion with live search token highlighting |
| **Postbox Contact** | Static | `1` | Mad-libs style inquiry letter, 3D envelope-fold postbox animation, and location card |

---

## Media Pipeline, LCP Discipline & Self-Contained Assets

- **Zero External CDN Fragility**: All 170+ raster assets, 7 portrait `.mp4` motion clips, brand emblem vectors, and custom SVG cursors live locally inside `public/`, ensuring deterministic offline and production builds.
- **AVIF / WebP Negotiation**: `next/image` serves modern compressed formats with explicit `sizes` attributes tailored to each grid and doorway container.
- **Strict LCP Prioritization**: Only above-the-fold hero centerpiece photography carries eager `priority` hints; below-the-fold hallway plates, polaroid walls, and gallery strips defer smoothly via native lazy loading without conflicting hint directives.

---

## Browser Compositor Budget & Runtime Performance

To maintain smooth frame pacing across desktop and mobile GPUs:

1. **Compositor-Only Keyframes**: Continuous animations (breathing, tail wagging, twinkle stars, footprint hops) animate exclusively `transform` and `opacity`—avoiding `width`, `height`, `top`, `left`, or `box-shadow` repaints.
2. **Passive Scroll Listeners & rAF Batching**: Scroll handlers register `{ passive: true }` and coalesce DOM reads/writes into single `requestAnimationFrame` frames.
3. **Scoped SVG Filters**: `<feTurbulence>` ink grain filters are applied selectively to static stamp seals rather than large scrolling containers, preventing software rasterization bottlenecks.
4. **Zero CSS-in-JS Hydration Cost**: Stylesheets arrive as static CSS chunks parsed natively by the browser's CSSOM engine before React hydration begins.

---

## Accessibility (WCAG) & Motion Inclusivity

- **Skip-to-Content Landmark**: Keyboard users receive an immediate focusable skip link at the top of `app/layout.tsx` targeting `#main-content`.
- **Adaptive Focus Rings**: High-visibility `:focus-visible` outlines calibrate automatically between `--cocoa` on light zones and `--butter` / `--milk` on dusk and midnight zones.
- **ARIA Live Feedback**: Form submissions, search result counts, and interactive rig states announce changes cleanly to assistive technologies.
- **Reduced Motion Safety**: `@media (prefers-reduced-motion: reduce)` disables continuous animations (breathing, wagging, star twinkles, curtain sweep) and forces intersection-revealed elements to `opacity: 1; transform: none` so content never stalls invisible.

---

## Project Structure

```text
.
├── app/
│   ├── layout.tsx               # Root HTML shell, variable Google Fonts, skip-link, intro veil & chrome
│   ├── globals.css              # Design tokens, diurnal gradients, custom cursors & keyframe primitives
│   ├── page.tsx                 # 8-scene primary narrative composition & JSON-LD metadata
│   └── [routes]/                # Pre-rendered catalog, dynamic detail storybooks, archive, gallery, guide, FAQ & contact
├── components/
│   ├── Header/                  # Hysteresis scroll-direction bar, scalloped hem & native <dialog> nav drawer
│   ├── Footer/                  # Midnight horizon skyline & layered vector basket rig
│   ├── IntroCurtain/            # Non-blocking scalloped reveal veil with footprint cadence
│   ├── PolaroidLightbox/        # Accessible keyboard-navigable <dialog> media viewer
│   ├── MeetSection/             # Sticky horizontal pinned hallway & floor parallax controller
│   ├── ChatJourney/             # Split sticky handheld messaging simulator
│   ├── TrustBook/               # Two-column ledger with SVG turbulence-masked ink stamps
│   ├── PhotoWall/               # Dusk masonry gallery with serrated tape & bounce-in stagger
│   ├── NightFAQ/                # Starlit evening backdrop with twinkling sky & accordion
│   └── [primitives]/            # Character SVG rig, 3D doorway leaves, scalloped edges & CTA buttons
├── data/                        # Strictly typed static datasets (catalog, archive, gallery, FAQ, trust seals)
├── hooks/                       # Viewport scroll-direction & intersection observer hooks
├── lib/                         # Shared animation & formatting utilities
└── public/                      # Self-contained raster imagery, portrait MP4 clips, brand emblem & vector cursors
```

---

## Getting Started & Verification Workflows

### Prerequisites
- **Node.js**: `18.17+` or `20.x`
- **npm**: `9+`

### 1. Install & Run Local Development Server

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Static Type-Check & Production Build

```bash
# Verify strict TypeScript types across all routes and components
npx tsc --noEmit

# Build optimized production bundle and pre-render all 52 static/SSG routes
npm run build
```

### 3. Serve Production Build Locally

```bash
npm run start
```

---

## Engineering Verification Checklist

- **Zero Utility Bloat**: Confirmed zero Tailwind directives, zero runtime CSS-in-JS, and zero third-party UI component dependencies.
- **Strict Type Safety**: `npx tsc --noEmit` passes with zero errors under strict TypeScript configuration.
- **Full Route Pre-Rendering**: `npm run build` compiles all 52 static and SSG routes with zero missing asset references.
- **Native Modal & Motion Compliance**: Verified native `<dialog>.showModal()` light-dismiss behavior and `@media (prefers-reduced-motion: reduce)` fallbacks across all interactive scenes.

---

## Motion Grammar, Easing Curves & Keyframe Timing Matrix

Every motion primitive in Pretzel adheres to a unified physical vocabulary. Rather than mixing arbitrary linear transitions with inconsistent bounce timings, all animations derive from four calibrated cubic-bezier curves:

| Motion Class | Timing Function | Duration | Physical Metaphor |
| --- | --- | --- | --- |
| **Spring Perk** | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `320ms–480ms` | Tactile ear perk, badge pop, heart particle launch |
| **Doorway Swing** | `cubic-bezier(0.22, 1, 0.36, 1)` | `450ms–620ms` | Heavy timber portal opening on brass hinges with damped settle |
| **Curtain Sweep** | `cubic-bezier(0.76, 0, 0.24, 1)` | `650ms` | Quilted fabric veil lifting smoothly off the morning stage |
| **Ambient Breath** | `cubic-bezier(0.45, 0, 0.55, 1)` | `2.8s–4.2s` | Continuous idle breathing, tail wagging, and nocturnal star twinkle |

### Keyframe Specification Reference

```css
/* Torso Breath Oscillation (Compositor-Only) */
@keyframes rig-breathe {
  0%, 100% { transform: scaleY(1) translateY(0); }
  50%      { transform: scaleY(1.028) translateY(-1px); }
}

/* Tail Root Alternation */
@keyframes rig-wag {
  0%   { transform: rotate(-12deg); }
  100% { transform: rotate(14deg); }
}

/* Nocturnal Starfield Twinkle (11 Staggered Nodes) */
@keyframes star-twinkle {
  0%, 100% { opacity: 0.28; transform: scale(0.85); }
  50%      { opacity: 1;    transform: scale(1.15); }
}

/* Upward Particle Heart Drift */
@keyframes heart-float {
  0%   { opacity: 0; transform: translate3d(0, 6px, 0) scale(0.6); }
  20%  { opacity: 1; transform: translate3d(0, -10px, 0) scale(1.05); }
  100% { opacity: 0; transform: translate3d(0, -48px, 0) scale(0.85); }
}
```

### Transform-Origin Discipline
- **Portal Doors**: `transform-origin: left center` ensures the door leaf rotates cleanly around its left jamb without detaching from the frame shadow.
- **Character Ears**: `transform-origin` is anchored precisely at each ear's cranial socket coordinate so spring-eased perks pivot naturally.
- **Envelope Flap**: `transform-origin: top center` inside a `perspective: 900px` container creates a crisp X-axis fold during form dispatch.

---

## Scroll & Intersection Event Lifecycle

Scroll-linked interactions avoid synchronous layout reads inside raw `scroll` callbacks. Instead, Pretzel batches geometry reads into a single `requestAnimationFrame` tick and delegates visibility detection to native `IntersectionObserver` instances:

```mermaid
sequenceDiagram
  participant User as Viewport Scroll
  participant Hook as useScrollDirection
  participant Pin as MeetSection (rAF)
  participant IO as useIntersection
  participant DOM as CSS Custom Properties

  User->>Hook: Passive scroll event
  Hook->>Hook: Apply delta hysteresis threshold
  Hook-->>DOM: Toggle header visibility state (up / down)

  User->>Pin: Scroll inside [data-pin-range]
  Pin->>Pin: Schedule single requestAnimationFrame
  Pin->>DOM: Write translate3d(trackX, 0, 0) + --floor-x
  Pin->>DOM: Interpolate portal rotateY angles

  IO->>DOM: Batch [data-reveal] threshold crossings
  DOM-->>DOM: Transition opacity + translateY -> resting state
```

### Observer Cleanup & Leak Prevention
Every client hook (`useScrollDirection`, `useIntersection`) returns deterministic cleanup functions in `useEffect` that disconnect `IntersectionObserver` instances, cancel pending `requestAnimationFrame` IDs, and remove `{ passive: true }` window listeners on route unmount.

---

## Responsive Grid & Breakpoint Topology

Layouts adapt across four primary viewport tiers without horizontal overflow or clipped typography:

| Breakpoint Tier | Viewport Width | Grid & Hallway Behavior | Navigation & Modal Pattern |
| --- | --- | --- | --- |
| **Compact Mobile** | `< 640px` | Single-column stack; 1-column masonry wall; native touch scroll for doorway cards | Sticky compact header + full-screen native `<dialog>` drawer |
| **Tablet Portrait** | `640px – 899px` | 2-column masonry wall; 2-column catalog blob grid; relaxed card spacing | Full-screen `<dialog>` navigation with circular reveal |
| **Compact Desktop** | `900px – 1199px` | 12-column editorial grid activates; sticky horizontal `[data-pin-range]` hallway engages | Inline desktop nav links with hover paw glyphs + WhatsApp CTA |
| **Widescreen** | `1200px+` | Full 3–4 column masonry wall; generous editorial gutters (`max-width: 1280px`); full parallax track | Inline desktop nav + multi-column footer horizon |

### Pinned-to-Flow Graceful Degradation
Because sticky horizontal scroll hijacking can feel cramped on narrow portrait screens, `MeetSection` checks viewport width via `matchMedia('(min-width: 900px)')` and `(prefers-reduced-motion: reduce)`. Below `900px` or under reduced motion, the pinned track height collapses cleanly and doorway cards render in a standard horizontal snap/scroll strip.

---

## SVG Filter & Clip-Path Pipeline Specification

### 1. Turbulence-Masked Rubber Stamps (`TrustBook`)
To replicate physical ink grain on warm paper without shipping heavy raster texture sprites, each passport stamp references an inline SVG `<filter>`:

```xml
<filter id="stamp-grain" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="3" seed="11" result="noise" />
  <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" in="noise" result="grain" />
  <feComposite in="SourceGraphic" in2="grain" operator="in" />
</filter>
```

Combined with `mix-blend-mode: multiply` over `--butter` and `--milk` surfaces, the ink color (`--rust`, `--forest`, `--maplewood`, `--cocoa`) naturally absorbs the underlying background warmth.

### 2. Procedural Bézier Blob Masks & Stroke Draw-In
Catalog portraits use normalized `clipPathUnits="objectBoundingBox"` Bézier curves so the organic silhouette scales proportionally across any card aspect ratio:
- An overlaid `<svg>` outline traces the identical Bézier path with `stroke-dasharray` set to the normalized path length.
- Upon intersection reveal, `stroke-dashoffset` animates smoothly to `0`, creating an effortless hand-inked framing effect around every photograph.

### 3. Night Sky Starfield Staggering (`NightFAQ`)
Eleven hand-positioned `<svg>` four-point star glyphs populate the `--sky-night-top` → `--sky-night-bottom` backdrop. Each star receives unique `animation-delay` (`0.1s` through `3.4s`) and `animation-duration` (`2.4s` through `4.6s`) values so the night sky shimmers organically without synchronized pulsing.

---

## SEO, OpenGraph & Structured Metadata (`JSON-LD`) Strategy

Every static and SSG route exports strongly typed Next.js `Metadata` objects alongside embedded `application/ld+json` structured graphs:

- **Canonical Route Hygiene**: Root `metadataBase` resolves consistent canonical URLs, OpenGraph preview imagery, and Twitter/X card metadata across all 52 routes.
- **Static Parameter Enumeration**: Dynamic detail routes implement `generateStaticParams()` directly against the typed catalog dataset, ensuring zero on-demand SSR fallback latency and 100% static edge cacheability.
- **Semantic Landmark Hierarchy**: Each page enforces a single `<h1>` display heading, logical `<h2>`–`<h3>` chapter nesting, `<main id="main-content">` landmark targeting, and descriptive `alt` attributes on every `next/image` surface.

---

## Component API & Props Contract Matrix

Every UI module exposes a minimal, strongly typed prop surface to keep server-to-client serialization lightweight and prevent accidental prop drilling:

| Component Module | Key Props & State | Responsibilities |
| --- | --- | --- |
| **Vector Rig** | `pose: 'run' \| 'peek' \| 'sit' \| 'tilt' \| 'snug' \| 'bow'`, `interactive?: boolean` | Renders the unified `viewBox="0 0 300 240"` SVG graph, runs ambient blink/breath/wag loops, and manages click/hover excitement states |
| **Portal Card** | `entry: CatalogEntry`, `doorColor: DoorVariant`, `openProgress?: number` | Renders 3D perspective jamb, rotating leaf (`rotateY`), availability tag, and focus-accessible link |
| **Scallop Edge** | `topColor: string`, `bottomColor: string`, `flip?: boolean` | Generates repeating vector scallop seams bridging adjacent chromatic zones |
| **Intro Curtain** | `durationMs?: number`, `onDismiss?: () => void` | Displays timed `--butter` scalloped veil with footprint cadence and reduced-motion bypass |
| **Polaroid Lightbox** | `items: GalleryFrame[]`, `activeIndex: number \| null`, `onClose: () => void` | Native `<dialog>.showModal()` media viewer with `ArrowLeft`/`ArrowRight` stepping and `closedby="any"` |
| **Chat Simulator** | `steps: JourneyStep[]`, `activeStep: number` | Synchronizes vertical reading milestones with interactive device frame, photo grids, and inline `<video>` |
| **Trust Book** | `entries: TrustEntry[]` | Two-column ledger combining static rig pose with `<feTurbulence>` distressed rubber-stamp seals |
| **Night FAQ** | `items: FaqEntry[]`, `searchable?: boolean` | Starlit accordion list with live search query token highlighting (`<mark>`) |

---

## Edge Deployment & Static Caching Architecture

Because all **52 routes** compile into static HTML, immutable hashed JS/CSS chunks, and self-contained media under `public/`, Pretzel requires zero origin database queries or cold-start serverless compute on page navigation:

```mermaid
flowchart LR
  Edge["Global Edge CDN\n(Immutable Static HTML + CSS + JS)"] --> Browser["Browser Engine\n(Zero Runtime Style Parse)"]
  Edge --> Media["Static Asset Cache\n(AVIF / WebP / MP4 / SVG Cursors)"]
  Browser --> Hydration["Selective Client Hydration\n(Scroll / Dialog / Simulator Islands)"]
```

### Cache & Asset Invalidation Characteristics
- **Immutable Static Chunks**: Next.js hashes every CSS Module and client island bundle (`_next/static/*`), enabling `Cache-Control: public, max-age=31536000, immutable` at the CDN edge.
- **Zero Origin Compute Overhead**: Dynamic detail views pre-render via `generateStaticParams()`, serving pre-built HTML directly from edge cache with sub-50ms TTFB globally.
- **Self-Contained Media Assets**: Keeping all photography, `.mp4` portrait clips, and custom vector cursors in `public/` eliminates third-party image CDN outages, CORS negotiation delays, and TLS handshake overhead.

---

## Quality Gates & Automated Audit Suite

Before any release or branch promotion, the codebase is validated against four deterministic engineering gates:

### 1. Strict TypeScript Verification
```bash
npx tsc --noEmit
```
Verifies 100% type coverage across `app/`, `components/`, `data/`, `hooks/`, and `lib/` with zero implicit `any` leaks or unguarded nullable accesses.

### 2. Production Static & SSG Compilation
```bash
npm run build
```
Confirms all 52 static and `generateStaticParams` routes compile cleanly, verifies `next/image` asset references, and emits bundle size telemetry.

### 3. Zero-Utility & Asset Integrity Audit
- Confirms zero Tailwind directives (`@tailwind`) or external CSS-in-JS packages exist in `package.json` or stylesheets.
- Verifies every referenced image, video clip, and SVG sprite resolves to an existing asset under `public/`.
- Confirms all interactive modals rely strictly on native `<dialog>.showModal()` with `overscroll-behavior: contain` and `closedby="any"`.

### 4. Accessibility & Reduced-Motion Verification
- Validates keyboard-only navigation across the sticky header, 3D doorway portals, corkboard FAQ accordions, and `<dialog>` lightboxes.
- Confirms `@media (prefers-reduced-motion: reduce)` immediately settles all intersection-revealed sections to `opacity: 1` and disables continuous loop transforms.

---

## Browser Compatibility & Progressive Enhancement Matrix

Pretzel relies on modern web standards while pairing bleeding-edge ergonomics with deterministic fallbacks so core navigation, reading, and media playback work reliably across engines:

| Platform Feature | Primary Modern Standard | Progressive Fallback Strategy |
| --- | --- | --- |
| **Modal Top-Layer** | Native `<dialog>.showModal()` + `closedby="any"` | Pointer-bounds backdrop click listener handles light-dismiss on browsers without `closedby` |
| **Scroll Containment** | `overscroll-behavior: contain` on `:modal` & `::backdrop` | Native `<dialog>` top-layer isolation prevents focus and keyboard escape |
| **Fluid Sizing** | `clamp()` + `aspect-ratio` containers | Explicit width/height dimensions prevent cumulative layout shift (CLS = `0`) |
| **SVG Ink Grain** | `<feTurbulence>` + `mix-blend-mode: multiply` | Clean flat vector ink seals render legibly even on software-rendered contexts |
| **Variable Fonts** | `next/font/google` (`SOFT`, `WONK`, `INFM`, `BNCE`) | Graceful weight & optical fallback to geometric system sans/serif stacks |
| **Pinned Hallway** | Sticky `translate3d` horizontal track (`>= 900px`) | Native horizontal/vertical touch flow on mobile and under `prefers-reduced-motion` |

---

## Architectural Decision Records (ADRs)

### ADR-001: Pure CSS Modules Over Utility-Class Frameworks
- **Context**: The interface relies heavily on multi-stop diurnal gradients, custom 3D perspective transforms, pseudo-element paper seams, and fine-grained keyframe choreography.
- **Decision**: Use `app/globals.css` for design tokens and keyframes paired with component-scoped `*.module.css` files, rejecting Tailwind and runtime CSS-in-JS.
- **Outcome**: Zero runtime style parsing overhead, clean readable markup free of 20-class utility strings, and strict CSSOM scoping across all 52 routes.

### ADR-002: Unified Single-Graph SVG Rig Over External Animation Runtimes
- **Context**: Shipping external `.json` Lottie or binary Rive players adds bundle weight and breaks direct CSS custom property / hover integration.
- **Decision**: Author a single semantic `<svg viewBox="0 0 300 240">` graph with `data-p` limb/expression targets driven by CSS transforms and lightweight vanilla timers.
- **Outcome**: Instant first-paint rendering, zero third-party animation runtime bytes, seamless synchronization with page color tokens, and native `prefers-reduced-motion` compliance.

### ADR-003: Native `<dialog>` Over Custom Portal Modal Libraries
- **Context**: Full-screen mobile drawers and multi-item gallery viewers typically pull in focus-trap, scroll-lock, and portal packages prone to z-index collisions.
- **Decision**: Build both drawers and lightboxes directly on native HTML `<dialog>.showModal()` with `dialog[open]` display scoping.
- **Outcome**: Browser-managed top-layer promotion, built-in `Escape` handling, and predictable accessibility semantics with minimal JavaScript.

### ADR-004: Static-First SSG Compilation & Local Media Bundling
- **Context**: Relying on runtime CMS queries or third-party media CDNs introduces TTFB variance, broken asset links, and build non-determinism.
- **Decision**: Pre-compile all 52 routes statically via `generateStaticParams` against typed TypeScript datasets and bundle all photography, motion clips, and vector cursors locally inside `public/`.
- **Outcome**: Predictable sub-50ms edge TTFB, zero runtime API failure modes, and self-contained reproducible builds.

---

## Code Style & Contribution Conventions

1. **CSS Module Isolation**: Place component styles in `<ComponentName>.module.css` alongside `<ComponentName>.tsx`; reserve `app/globals.css` strictly for shared design tokens, diurnal surface variables, font bindings, and reusable `@keyframes`.
2. **Semantic Token Usage**: Always reference `--ink`, `--ink-soft`, `--milk`, `--butter`, or `--cocoa` rather than hardcoding hex literals inside component stylesheets so `[data-tone="dark"]` inversions remain consistent.
3. **Compositor-First Motion**: Restrict continuous CSS animations to `transform` and `opacity` properties, and verify all new scroll-revealed blocks include `@media (prefers-reduced-motion: reduce)` fallbacks.
4. **Native Landmark & Modal Hygiene**: Preserve single-`<h1>` hierarchy per route, keep `next/image` `priority` reserved exclusively for above-the-fold LCP assets, and implement overlays using native `<dialog>.showModal()`.
5. **Pre-Push Verification**: Ensure `npx tsc --noEmit` and `npm run build` pass with zero errors before merging to `main`.

---

## Security & Privacy Posture

- **Zero Client-Side Secret Exposure**: Pure static/SSG delivery with no exposed API keys, private tokens, or third-party tracking beacons in client bundles.
- **Strict Content & Input Hygiene**: Search queries in the FAQ corkboard are escaped cleanly via React text node slicing (zero `dangerouslySetInnerHTML` injection vectors).
- **Minimal Attack Surface**: Eliminating third-party UI kits, runtime CSS-in-JS parsers, and external CDN script tags minimizes supply-chain exposure.

---

## Runtime Telemetry & Build Reproducibility

- **Deterministic Asset Fingerprinting**: All production CSS Modules and client islands emit content-hashed filenames under `_next/static/`, guaranteeing immutable CDN caching across deployments.
- **Zero-Config Local Verification**: Running `npm run build && npm run start` reproduces the exact edge output locally without environment secrets or external service dependencies.
- **Strict Dependency Footprint**: Minimal production dependencies ensure rapid cold installs, clean security audits, and predictable long-term maintenance.
