# Pretzel

**An interactive, narrative-driven web storefront engineered with zero CSS utility frameworks, multi-stage scroll choreography, procedural vector masking, and static-first Next.js 14 delivery.**

Pretzel treats the browser canvas as a continuous atmospheric story rather than a grid of disconnected cards. From an initial quilted reveal curtain through eight uninterrupted surface temperature zones—morning cream, butter gold, sunset ochre, burnt dusk, starlit plum, and deep timber night—the interface orchestrates typography, SVG geometry, physical perspective transforms, and accessible native top-layer primitives into a cohesive, tactile experience.

---

## System Architecture

```mermaid
flowchart LR
  Scroll["Scroll & Intersection Observers"] --> Surface["Chromatic Surface Engine\n(--sky-top / --sky-bottom / data-tone)"]
  Scroll --> Pin["Pinned Horizontal Track\n(translate3d + floor parallax)"]
  Scroll --> Rig["Vector Kinematics Rig\n(6 CSS-driven SVG poses)"]
  Data["Typed Static Datasets\n(Catalog / Gallery / FAQ)"] --> SSG["Next.js 14 SSG Pipeline\n(52 Pre-Rendered Routes)"]
  SSG --> Media["Self-Contained Media\n(AVIF/WebP + Inline MP4 + SVG Masks)"]
  Surface --> Native["Native Top-Layer UI\n(<dialog>.showModal + closedby=any)"]
```

---

## Architectural Philosophy

### 1. Atmospheric Surface Progression
Pages do not switch themes arbitrarily; vertical scroll maps to a deliberate chromatic arc driven exclusively by semantic CSS custom properties (`--sky-top`, `--sky-bottom`, `--ink`, `--ink-soft`, `[data-tone="light" | "dark"]`):

| Zone | Sky Gradient | Ink Tone | Narrative Role |
| --- | --- | --- | --- |
| **Dawn Entry** | `#fffdf8` → `#fff1d8` | Deep Cocoa (`#2a170e`) | Opening statement, quilted lineup, and primary CTAs |
| **Golden Hallway** | `#fff1d8` → `#fbe3b4` | Deep Cocoa (`#2a170e`) | Sticky horizontal track with 3D perspective doorways |
| **Sunset Wall** | `#a65a30` → `#4d2b19` | Warm Milk (`#fffdf8`) | Masonry memory wall, serrated tape overlays, and lightbox |
| **Midnight Archive** | `#4d2b19` → `#2f1a10` | Warm Milk (`#fffdf8`) | Twinkling starfield, interactive FAQ accordion, and horizon footer |

- **Zero Utility-CSS Overhead**: Every layout container, responsive breakpoint, custom keyframe, and surface treatment lives in pure CSS (`app/globals.css`) paired with strictly scoped **CSS Modules** (`*.module.css`). There is no runtime style injection and zero third-party UI component dependencies.
- **Variable Font Axes Control**: Typography leverages full variable-font parametric axes via `next/font/google`:
  - **Display (`Fraunces`)**: Tuned with `"SOFT" 100`, `"WONK" 1`, and optical sizing (`opsz 144`) for expressive organic terminals.
  - **UI Body (`Figtree`)**: Clean geometric grotesque calibrated for high readability across light and dusk contrast surfaces.
  - **Annotations (`Shantell Sans`)**: Tuned with informal axis `"INFM" 60` and bounce `"BNCE" 30` for handwritten margin notes, tags, and captions.

### 2. Multi-Rig Vector Kinematics
The recurring mascot character is built around a single hierarchical inline `<svg viewBox="0 0 300 240">` geometry graph partitioned by semantic part attributes (`[data-p="root"]`, `shadow`, `body`, `haunch`, `head`, `earL`, `earR`, `open`, `shut`, `happy`, `tongue`, `mouth`, `ledge`, plus four articulated limbs):

- **Pose State Machine**: Pure CSS transforms reconfigure limb origins, torso tilt angles, facial expressions, and visibility across six distinct poses (`run`, `peek`, `sit`, `tilt`, `snug`, `bow`) without swapping DOM nodes or loading external Lottie/Rive runtimes.
- **Tactile Micro-Interactions**: Pointer interaction switches eye/mouth geometry into excited states, rotates ear pivots with spring easing (`cubic-bezier(0.34, 1.56, 0.64, 1)`), cycles contextual speech bubbles, and spawns upward-drifting particle hearts.

### 3. Scroll-Linked & Interactive Story Modules
- **Sticky Horizontal Pinned Hallway (`MeetSection`)**: On desktop viewports, vertical scroll across `[data-pin-range]` converts seamlessly into sub-pixel `translate3d(-x, 0, 0)` track displacement and floor-tile parallax (`--floor-x`) while progressively triggering 3D perspective doorway swings (`rotateY(78deg)`).
- **Split Sticky Simulator (`ChatJourney`)**: Intersection observers synchronize active step progression with a tilted handheld messaging simulator featuring chip shortcuts, photo grids, in-app `<video>` playback controls, and animated typing states.
- **Tactile Paper Physics & SVG Filters**:
  - **Distressed Stamp Masks**: Passport-style trust seals combine `mix-blend-mode: multiply` with an inline `<feTurbulence type="fractalNoise">` SVG filter mask to achieve authentic rubber-stamp ink grain.
  - **Procedural Blob Portraiture**: Catalog index frames clip raster photography inside organic Bézier vector paths synced with double-stroked ink outlines (`stroke-dasharray` / `stroke-dashoffset` draw-in) and hover-reactive margin doodles.
  - **Corkboard & Masonry Walls**: Customer memory walls combine multi-column CSS masonry with randomized tilt transforms, translucent serrated tape polygons, bounce-in animations, and wood-framed sticky-note accordions supporting real-time search highlighting.
  - **Interactive Mail Dispatch**: Contact inquiries fold along an X-axis perspective hinge into an envelope animation that drops into a rising postbox with flag choreography.

### 4. Accessibility & Native Top-Layer Primitives
- **Zero-Polyfill Native `<dialog>`**: Full-screen mobile navigation and multi-item photo lightboxes render through native HTML `<dialog>.showModal()` with `closedby="any"` light-dismiss and pointer-bounds fallback listeners, unconditional `dialog[open]` display scoping, and `overscroll-behavior: contain` on `:modal` and `::backdrop`.
- **Keyboard & Motion Inclusivity**: Includes focus-visible ring treatments across light/dark tones, skip-to-content navigation landmarks, ARIA live regions for async feedback states, and complete `@media (prefers-reduced-motion: reduce)` fallbacks ensuring revealed elements never stall at `opacity: 0`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 14 (`14.2.35`, App Router, Static & SSG prerendering across 52 routes) |
| **Language** | TypeScript 5 (`strict` compiler verification) |
| **Styling Engine** | Pure CSS Custom Properties + CSS Modules (zero Tailwind, zero runtime CSS-in-JS) |
| **Typography** | `next/font/google` Variable Fonts (`Fraunces`, `Figtree`, `Shantell_Sans`) |
| **Media Pipeline** | `next/image` (AVIF/WebP negotiation, explicit aspect/focal positioning, conditional LCP priority) & HTML5 inline video |
| **Vector Graphics** | Hand-authored inline SVG sprites, clip paths, patterns, and noise filters |

---

## Project Structure

```text
app/
├── layout.tsx               # Root document, variable fonts, skip-link, intro veil, persistent chrome
├── globals.css              # Design tokens, custom vector cursors, typography scale, motion primitives
├── page.tsx                 # 8-scene primary composition & JSON-LD structured data
└── [routes]/                # Pre-rendered catalog, archive, masonry wall, journey guide, FAQ & contact views (52 static/SSG routes)

components/
├── Header/                  # Scroll-direction header, scalloped bottom hem, circular-reveal nav dialog
├── Footer/                  # Starry midnight horizon silhouette & layered basket vector rig
├── IntroCurtain/            # Non-blocking scalloped intro overlay with running footprint cadence
├── PolaroidLightbox/        # Accessible keyboard-navigable <dialog> image viewer
└── [scene-modules]/         # Character SVG rig, sticky horizontal doorway track, chat simulator & stamp book

data/ & lib/ & hooks/        # Typed static datasets, scroll listeners & intersection reveals
public/                      # Pre-bundled vector cursors, brand emblem, photography & portrait MP4 clips
```

---

## Getting Started

### Prerequisites
- Node.js **18+** (or 20+) and npm **9+**

### Local Development

```bash
# Install dependencies
npm install

# Start the development server at http://localhost:3000
npm run dev
```

### Production Build & Verification

```bash
# Static TypeScript type-check
npx tsc --noEmit

# Compile optimized production bundle & static/SSG pages
npm run build

# Serve the production build locally
npm run start
```

---

## Key Engineering Highlights

- **52 Pre-Rendered Routes**: Every core route and dynamic item page pre-compiles at build time (`generateStaticParams`), ensuring instant TTFB and full SEO / OpenGraph discoverability out of the box.
- **LCP & Decode Discipline**: Above-the-fold centerpiece photography uses eager `priority` fetching, while below-the-fold hallway plates, polaroid walls, and gallery strips defer smoothly via native lazy loading without conflicting hint directives.
- **Self-Contained Media Distribution**: All referenced raster imagery, portrait motion clips, and vector cursors are bundled cleanly inside `public/` with zero fragile external CDN runtime dependencies.
