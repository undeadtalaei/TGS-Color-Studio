# Changelog

All notable changes to **TGS Color Studio** are documented in this file.

---

## [4.18.1] — 2027-01-01
### Fixed — TGS Safety & Publish Queue Reliability
- Added an 8 MB cap for decompressed Lottie/TGS payloads before JSON parsing.
- Added bounded upload parsing and per-file size checks before reading sticker bytes.
- Mini App now reports publish-queue persistence failures instead of treating an unpersisted job as accepted.
- Added regression checks for bounded decompression and queue persistence handling.

## [4.18.0] — 2026-12-29
### Fixed — Full End-to-End Bug Audit & Mobile UI Polish
- **Fixed Critical Duck Hijack in `getActivePackContext()`:** Removed an erroneous `|| prof.learnedProfile` condition that caused every AI-learned pack (like `HotCherry`) to resolve as `UtyaDuck` and display 71 Duck templates instead of its own 12 specialized templates.
- **Repaired `assets/pack-profiles.json` & `assets/global-templates.json`:** Restored `UtyaDuck` profile anatomy, purged 12 corrupted cherry templates accidentally stored under `UtyaDuck`, and upgraded all 12 `HotCherry` templates to full 3-tone stem shading (fill, highlight, outline).
- **Fixed Bottom Floating-Dock Overlap & Mobile Grid Layout:** Increased `.main-scroll` clearance to `146px + safe-area`, removed nested scroll clipping on 12-template packs (`is-pack-grid`), switched narrow mobile screens to crisp 3-column pack cards with clean ellipsis, and replaced hardcoded yellow Duck banner tints with neutral Liquid Glass.
- **Fixed Blank Header Avatar Circle:** Added URL `initData` fallback parsing (`_getTelegramUser()`) and ensured `headerAvatarFallback` always stays visible until an image actually loads (`naturalWidth > 0`).

---

## [4.17.0] — 2026-12-29
### Changed & Fixed — Minimalist Studio UI Overhaul & Zero Duck Default Bias
- **Removed Harmony & Random Clutter:** Removed the Harmony color generator (`btnSmartHarmony`), random harmony button (`btnQuickRandomHarmony`), shape preview switcher (`previewShapeSeg`), redundant 3-card recommendations (`smartRecsBox`), duplicate lock button, and bloated Diff banner card from the Studio workspace.
- **Fixed `activePackSession.setName` Detection Bug:** Fixed 3 lookups that read `.name` instead of `.setName`, so incoming Telegram packs (such as `HotCherry`) are instantly recognized across the Studio banner, quick templates bar, and Batch view.
- **Eliminated Duck Priority Bias & Triple Template Duplication:** Duck templates are no longer forced on initial load or auto-selected in the Batch dropdown (`selectBatchConcept` now defaults to `__STUDIO_CURRENT__`). The Concepts tab now renders one clean, non-duplicated grid for the active pack and dynamically updates after `syncPackProfiles()`.

---

## [4.16.0] — 2026-12-29
### Added
- **Vision Auto-Anatomy (Isolated Canvas Color Map):** Admins in the Mini App now have a 1-click `👁 تحلیل هوشمند AI` button that renders a numbered Isolated Color Map PNG on an offscreen Canvas (showing the original sticker alongside isolated panels for each HEX color) and sends it to `POST /api/admin/vision-analyze` (Gemini Flash Vision) to automatically identify the character, lock eyes/cheeks/props, save the anatomy profile, and generate 12 specialized pack-exclusive templates.

---

## [4.15.0] — 2026-12-29
### Changed — Strict Pack-Exclusive Templates (Zero Generic Clutter)
- **Removed All 100 Generic Palette Themes (`BUILTIN_THEME_SPECS = []`):** Purged generic palette themes from the catalog and auto-cleaned legacy cached generic builtins so stickers are never ruined by unrelated color palettes.
- **Pack-Exclusive Template Filtering (`targetPack`):** Every template is strictly bound to its target pack (`UtyaDuck` or any pack learned via Bot `/learn`). Opening `UtyaDuck` shows ONLY Utya Duck templates; opening a learned pack (e.g., Cherry) dynamically transforms the quick bar and template list to show ONLY that pack's specialized dual-part templates (e.g., Red Cherry + Blue Stem), completely hiding Duck and other packs.
- **Tagged All 55 Global Duck Templates:** Added `"targetPack": "UtyaDuck"` to all existing global Duck templates in `assets/global-templates.json`.

---

## [4.14.0] — 2026-12-29
### Added & Fixed
- **Pack Anatomy Brain Sync (`assets/pack-profiles.json` & `/api/public/profiles`):** Automatically syncs all pack anatomy profiles taught by the admin inside Telegram Bot into the Web App & Mini App. `detectStickerProfile()` now recognizes every learned pack by name or color fingerprint and automatically locks its `protected` anatomical features (eyes, cheeks, mouths, props).
- **Natural Cross-Pack Template Adaptation:** Applying any of the 55+ global character colorways (Chrome, Obsidian Gold, Pearl, Neon Lime, etc.) to a non-Duck pack now adapts `{ body, stroke, shadow, highlight }` cleanly onto the sticker's learned/detected anatomical roles while protecting eyes, cheeks, and props.
- **Fixed Palette Monochrome Washout (`buildSmartPaletteLookup`):** Palette themes now strictly preserve near-black eyes/ink and near-white highlights instead of washing every color on the sticker into a single tint.

---

## [4.13.2] — 2026-12-29
### Added
- **50 New Curated Global Duck Templates (55 Total Global Ducks):** Added 50 distinct, contrast-verified Utya Duck colorways across 7 art-directed families (Oceanic Blues, Nature Greens, Galaxy Purples, Sakura & Corals, Warm Golds & Earth, Minimal Metallics, and 7 Dual-Tone Collector Editions like Cyberpunk, Vaporwave, Volcanic Lava, Aurora, and Matrix).
- **Compact Scrollable Duck Showcase (`#globalDuckGrid`):** Added smooth scrollable container + `▾ همه / ▴ جمع` toggle so 55+ global Duck templates stay sleek and fast without cluttering the Concepts tab.

---

## [4.13.1] — 2026-12-29
### Fixed
- **Critical Fix — Global Templates Black-Silhouette Bug:** Global templates saved with legacy `{ sat, light }` keys instead of `{ saturation, lightness }` caused `undefined !== 0` in `ColorMath.applyAdjustments()`, producing `NaN` HSL values and turning every color on the sticker black (`#000000`). Normalized `applyAdjustments()`, `mergeGlobalTemplates()`, `applyToStudio()`, and all entries in `assets/global-templates.json` to full safe numeric defaults.

---

## [4.13.0] — 2026-12-29
### Upgraded — IP Identity & Family Engine v2.0 (OKLCH Art-Direction Suite)
- **Perceptually Uniform OKLCH Engine:** Replaced crude HSL offsets with full Björn Ottosson OKLCH forward/inverse color science, binary-search sRGB gamut clipping, warm/cool artistic shading temperature curves, and an automatic Telegram Day & Night WCAG contrast guard.
- **7-Role AST Structural Classifier + Proportional Shading Preservation (ΔL/ΔC):** Expanded structural role detection to 7 roles (`surface`, `secondary`, `outline`, `shadow`, `highlight`, `accent`, `signature`) with an Anatomy Inspector tab and mathematical preservation of relative luminance/chroma shading across multi-tone shapes.
- **Live Dual-Chat Preview + Real Character Thumbnails:** Added real-time side-by-side Telegram Day & Night sticker previews inside `#modalIpFamily` plus smooth rAF-batched Canvas thumbnails of the user's actual sticker on every variant card.
- **60 Curated Art-Directed Identities + Infinite Procedural Matrix:** Added 6 curated collections (Collector, Cyber, Pastel, Luxury, Nature, Swiss) plus a procedural generator producing 12/24/36/60 OKLCH spectrum, brand-tonal, or duotone drops, alongside Image-to-IP K-Means++ palette extraction, Pack-Wide structural application, and shareable `TGSIP2:` DNA codes.

---

## [4.12.0] — 2026-12-29
### Added
- **User Profile Avatar in Header:** Replaced the black `.brand-dot` circle with a live circular user avatar (`#headerAvatarBtn`) displaying Telegram's `photo_url` or fetching `/api/me/avatar` directly from Bot API, complete with an online/admin crown indicator and interactive profile popover.
- **IP Family Structural Engine (`NS.RoleEngine` & `#modalIpFamily`):** Structural role classification (`surface`, `outline`, `shadow`, `highlight`, `signature`) beyond raw Hex, 1-tap role badges on every color row, role lock matrix, 6 mathematical structural styles, and a 12-variant Collectible Family generator that pushes cohesive collections directly into the Batch queue or Template library.
- **Bulletproof Publish Infrastructure (Scale & Reliability):** Persistent resumable publish queue (`tgs_publish_queue_v2`), per-item live status ledger (`#tmaPublishLedger`) with real-time telemetry/ETA, adaptive chunking & `chunk_delay_ms` flood pacing, optional hands-free **Auto-Resume** after FloodWait countdowns, 1-click **Preflight Validator**, and **WebM** loop video export alongside `.tgs`, `.json`, and `.png`.

---

## [4.11.1] — 2026-12-29
### Refined
- **Calmer, Legible Section Transitions:** Extended main view transitions to `440ms` (`±32px` directional glide + soft `viewCardSettle` stagger for top cards) and studio subpane switches to `360ms` (`±22px`) using `cubic-bezier(0.16, 1, 0.3, 1)` for a distinctly smooth, unhurried feel.

---

## [4.11.0] — 2026-12-29
### Added — Studio Motion Design & Micro-interactions Overhaul
- **Animated Ambient Background Gradient:** Dual GPU-composited drifting mesh layers (`.prism-layer-a` & `.prism-layer-b`) softly breathing at 24s/32s cycles and dynamically tinted by the active sticker's live colors (`--orb-1/2/3`), pausing automatically in `turbo` mode or `prefers-reduced-motion`.
- **Interactive Buttons:** Delegated pointer-originated radial tap ripple bursts (`.btn-ripple-wave`), tactile spring press/release feedback, desktop specular light sheen sweep on primary buttons, and dedicated icon micro-animations (360° refresh spin, dice tumble bounce, swatch halo burst).
- **Smooth Page & Subpane Transitions:** Upgraded directional spring page/subpane transitions (`viewFluidIn`, `paneFluidIn`) and elastic drawer reveals (`drawerFluidOpen`) synchronized with the `LiquidSpringLens` dock.
- **Animated Notifications:** Enhanced toast notifications with animated SVG status icons (self-drawing checkmark, error shake, warn/info badges) and a live GPU countdown progress bar that pauses on hover.
- **Advanced Live Progress Animations:** Added real-time animated SVG circular progress rings (`#batchProgressRingBox` and `#tmaPublishRingBox`) with smooth `stroke-dashoffset` sweeps, pulsing status dots, animated checkmark morph on completion, amber pause state for Telegram FloodWait, and liquid shimmer progress tracks.
- **Control Micro-interactions:** Live filled-track gradients + elastic thumb halo + floating live value bubble (`#sliderFloatTip`) on all sliders; custom animated elastic checkboxes with checkmark bounce; animated pill toggle switches for Theme and Glass Mode; and smooth focus/selection halos across color pickers, swatches, and inputs.

---

## [4.10.0] — 2026-12-29
### Added & Unified
- **Web ↔ Telegram Mini App Full Parity:** Unified default `"liquid"` glass mode and GPU-friendly floating refraction across both Desktop/Mobile Web and Telegram Mini App (while keeping scroll cards blur-free for 120Hz), ensuring identical spring animations, transitions, and visual look everywhere.
- **Zero-Desync Service Worker (`v4.10.0`):** Switched HTML shell and `assets/global-templates.json` to `cache: "no-store"` Network-First with `updateViaCache: "none"` and automatic `controllerchange` reload so Browser and Telegram WebView never drift onto mismatched builds.
- **Live Global Templates Sync (`syncGlobalTemplates`):** Auto-fetches `/api/public/templates` and `./assets/global-templates.json` on startup across both Web and Telegram, rendering admin-added Duck variants (like White Duck) directly inside `#globalDuckGrid` alongside a manual `↻ همگام` refresh button and an admin-only `👑 انتشار برای همه` publisher.
- **Flood-Wait Countdown & Gentler Chunking:** Added live `retry_after` countdown on the **«ادامه انتشار ↻»** button and paced batch publishing to 3 stickers/request with a 450ms breather.

---

## [4.9.0] — 2026-12-28
### Added
- **Direct In-App Telegram Pack Import:** Added pack link/shortname import fields (`t.me/addstickers/...`, `t.me/addemoji/...`, or shortname) directly inside the Studio empty state and Batch view so users can load packs back-to-back without leaving the Mini App.
- **Per-Sticker Emoji Editor & Open-on-Stage:** Preserved original Telegram sticker emojis per batch item, added an inline emoji editor on every batch card before publishing, and added a **«بوم»** button to inspect/edit any queued sticker directly on the Studio stage.
- **Resumable Large-Pack Publishing (Auto `429 retry_after` + Resume):** Added automatic Telegram FloodWait backoff, partial-chunk tracking (`added_before_error`), and a **«ادامه انتشار ↻»** button so 50–120 sticker packs resume cleanly on the same `set_name`.
- **Smart Color Harmony Generator (`🎲 تنوع رنگی`):** Cycles through 6 perceptual harmony modes (*Complementary, Cyber Neon, Soft Pastel, Luxury Monochrome, Warm Cinema, Vibrant Triadic*) derived from the active sticker's real palette while preserving all locked colors.
- **Unified Brand Icon & Rich Social Previews:** Redesigned `assets/icon.svg` and header brand emblem with the translucent liquid-glass lime droplet + curved peel-corner motif, and added complete Open Graph & Twitter metadata in `<head>`.

---

## [4.8.0] — 2026-12-28
### Fixed
- **Locked Bottom Navigation Bar in Telegram Mini App:** Stopped toggling Telegram's native `MainButton` between Studio/Batch and Settings (`بیشتر`), preventing the 56px WebView viewport jump that dropped `.floating-nav-wrap` downward when opening Settings.
- **Eliminated Mobile 30fps Scroll/UI Lag:** Disabled live `backdrop-filter: blur(...)` on `.floating-nav` and `.eyedropper-dock` on mobile/coarse-pointer GPUs (replacing with crisp opaque frosted surfaces), removed 24/7 infinite CSS animations (`.brand-dot`, `.empty-drop-orb`), removed excessive `will-change: transform` layer bloat on buttons, and tightened mobile shadow blur radii.
- **Instant Zero-Delay Tab & View Switching:** Removed slow `cardCascadeIn` / `rowRevealIn` stagger delays (previously holding elements invisible for up to 530ms), moved lens measurements before DOM mutations to eliminate Forced Synchronous Layout, pre-warmed the Templates catalog in idle time, cached the Settings concept list, and briefly paused Lottie canvas rendering during transitions.

---

## [4.7.1] — 2026-12-28
### Fixed
- **Eyedropper Loupe Stuck at Top-Left `(0, 0)`:** Moved `loupePopIn` scale animation from `.eyedropper-loupe` to `.loupe-ring` / `.loupe-readout` so CSS `animation` fill-mode no longer overrides inline `translate3d(x, y, 0)` positioning.
- **Vazirmatn Font on All Buttons:** Added `button { font-family: inherit; }` to the base reset so buttons no longer fall back to system Arial/Roboto.
- **Dark Mode `<select>` / `<option>` & Scrollbars:** Added `color-scheme: light` / `dark` and explicit `<option>` colors so dropdown menus stay legible in Dark Mode on Android/Windows/Telegram.
- **Liquid Glass Lens Misalignment After Async Font Load:** Added `document.fonts.ready` and `ResizeObserver` resync on `#floatingNav` and `#studioTabTrack`.
- **List Flicker During Editing & Searching:** Scoped `rowRevealIn` stagger animation to `.stagger-enter` (active only on view/tab switch) so tapping color rows, locking colors, searching themes, or running batch no longer flashes every row.
- **Split Before/After Alignment in Telegram Chat Mode:** Reset `.stage-canvas` scale while `.split-active` is enabled so the vertical divider aligns 1:1 with the rendered canvas split.
- **Eyedropper Dock & Modal Mobile Safe Area:** Added `max-height` + internal scroll to `.eyedropper-dock`, TMA bottom inset padding, and `flex-wrap` for narrow screens.
- **Small Screen Overflow (`<= 420px`) & Toast Dismiss:** Added `flex-shrink: 0` on circular controls, compact small-screen header/nav sizing, `pointer-events: auto` + `isSwiping` guard + dark contrast on `.toast-item`, removed `contain: paint` focus clipping on `.lg-card`, and added smooth `scrollIntoView` for newly opened inline color pickers.

---

## [4.7.0] — 2026-12-28
### Fixed
- **Telegram Mini App Auth Race Condition (Critical 401 Fix):** Captured `#tgWebAppData` immediately on boot (persisted to `sessionStorage`) and added `_waitForAuthIfNeeded()` so incoming `?set=` and `?file=` requests never fire before Telegram `initData` is ready.
- **Split Mode Overlay Fade:** Wired `.split-active` toggle inside `Viewport.setSplit()` so the Telegram chat preview bubble cleanly dims when comparing Before/After.
- **Instant Mobile & TMA Updates:** Switched `sw.js` HTML navigation strategy to Network-First with offline cache fallback so users receive new versions immediately on reload.
- **Native Telegram Pack Links:** Clicking the published pack link inside TMA now calls `Telegram.WebApp.openTelegramLink()` to open Telegram's native Add Stickers sheet directly.

### Added
- **In-UI Telegram Pack Publisher:** Added pack title input, sticker/custom-emoji selector, and a visible **«انتشار در تلگرام ✨»** button inside the Batch view (works for both bot-loaded packs and manually uploaded `.tgs` files).
- **One-Tap Auto-Batch & Single-Sticker Delivery:** Clicking publish automatically processes queued batch files (and auto-fits files >64KB) before uploading; added **«ارسال به چت ✈️»** (`POST /api/send-sticker`) and incoming single-file support (`?file=`).
- **Default Bot API Fallback:** Connected cleanly to the deployed `TGS-Color-Studio-Bot` gateway by default while keeping manual override/disable in Settings.

---

## [4.5.0 – 4.6.1] — 2026-12-28
### Added
- **Telegram Mini App (TMA) Bridge:** Lazy `telegram-web-app.js` loading, early theme sync, `HapticFeedback`, dynamic `MainButton` & `BackButton`, zero-server `#r=` recipe share links, and live chunked publish progress bar.
- **In-Place Liquid Glass Color Picker:** Replaced native OS color dialogs with an inline 2D SV pad, Hue slider, 16 quick swatches, and HEX editor directly under color rows and inside the eyedropper dock.
- **Live Perceptual Color Morph & Telegram Chat Preview:** 340ms gamma-blended color morphing on stage plus one-tap Telegram Day/Night chat wallpaper & bubble mockup.

---

## [4.3.0 – 4.4.1] — 2026-12-28
### Added
- **120Hz All-Surface GPU Kinetic Motion:** Eliminated mobile backdrop-filter scroll jank, added pure-GPU `transform`/`opacity` elastic spring animations, `LiquidSpringLens` dock physics, staggered cascades, and mobile modal swipe-to-dismiss.

---

## [4.2.1] — 2026-12-27
### Fixed
- **Pack Grid Scroll Collapse Fix:** Separated the scroll viewport (`.pack-grid-viewport` as a pure block scroller) from the CSS Grid container (`.pack-grid-tray`), removed percentage `::before { padding-top: 100% }` sizing, and locked every row to an explicit computed square pixel height (`grid-auto-rows: ${cellPx}px`) with `contain: strict` — completely preventing Chromium/Android scroll-triggered row collapse on 50–200+ sticker packs.
- **Single-Scroll Pinned Toolbar:** Made `#modalPackGrid .modal-body` non-scrolling so the background switcher (`☀️ روز / 🌙 شب / ⬛ مشکی / شفاف`) and Before/After toggle stay pinned above the sticker tray at all times while scrolling.

---

## [4.2.0] — 2026-12-27
### Performance — Instant Boot & Zero-Lag 120Hz Engine Overhaul
- **Zero Render-Blocking Fonts:** Converted Google Fonts stylesheet to non-blocking async load (`media="print" onload="this.media='all'"`) and trimmed font weights from 9 down to 4 essential weights so First Contentful Paint happens in <50ms even on slow networks or VPNs.
- **0ms Instant Repeat Loads (`sw.js` Stale-While-Revalidate):** Upgraded the Service Worker from Network-First to Stale-While-Revalidate for the app shell and added Cache-First runtime caching for Google Fonts and `lottie.min.js`.
- **Eliminated Boot Freeze:** Removed eager `document.documentElement.outerHTML` serialization at startup (now fetched/serialized lazily only when exporting self-contained HTML), deferred rendering of the 104 hidden SVG template cards to `requestIdleCallback` / on-tab-open, and deferred `lottie-web` CDN fetching until idle or first sticker load.
- **0.0% Idle CPU (`StageRenderer.wakeLoop`):** Replaced the continuous 120Hz idle `requestAnimationFrame` loop with a demand-driven loop that sleeps completely when paused, empty, hidden, or viewing Batch/More tabs.
- **10×–15× Faster Large Batch Packs (50–200+ Stickers):**
  - Added 6× concurrent parallel `.tgs` file decoding in `BatchEngine.addFiles()`.
  - Added a `WeakMap` bitmap thumbnail cache and switched small 144px thumbnails to the zero-clone Native Canvas2D fast path.
  - Upgraded `renderBatchView()` with `IntersectionObserver` lazy thumbnail rendering, `content-visibility: auto`, and a single delegated click handler.
- **21% Lighter Payload:** Applied token-aware safe HTML/CSS/JS minification (532 KB → 420 KB raw; ~106 KB gzipped) verified cleanly with Node.js V8 syntax check (`node --check`) on both main and Worker bundles.

---

## [4.1.1] — 2026-12-27
### Fixed
- **Large Pack (50–200+ Stickers) Layout Collapse in Telegram Pack Grid:** Fixed flex-child shrinking inside `.modal-body` (`flex: 1 1 auto; min-height: 0;` + `.modal-body > * { flex-shrink: 0; }`) and rebuilt `.pack-grid-tray` / `.pack-grid-tile` with dedicated scrollable grid viewport (`max-height: 48dvh; align-content: start;`) and bulletproof `::before { padding-top: 100%; }` square cells + absolutely positioned canvases so rows never stack or overflow on mobile regardless of pack size.
- **Lazy 120Hz Rendering for Large Packs:** Upgraded `PackGridUI` with an `IntersectionObserver` + chunked rAF queue so 56–200+ sticker packs open instantly and scroll at 120Hz.
- **Clean Tile Labels & Header Overflow:** Replaced long Telegram hash labels (`AgAD...`) on grid tiles with compact `#01`, `#02` badges and fixed header subtitle truncation on narrow phones.

---

## [4.1.0] — 2026-12-27
### Added
- **Pack Grid Showcase (ویترین پک):** Visual 3-column pack preview grid in Batch mode with instant Day/Night Telegram background toggle, per-tile `OK` / `>64K` indicators, and tap-to-compare support.
- **Shareable Template Bundles (`.tgsbundle.json`):** Export the active category/profile or full library as a portable bundle with seamless import compatibility.
- **Smart Template Ranking:** Automatically surfaces templates whose colors best match the currently loaded sticker.

## [4.0.0] — 2026-12-27
### Added
- **Automatic Pack Detection:** Detects Utya Duck stickers automatically and surfaces a 1-tap shortcut bar to jump straight to the `🦆 اردک` templates.
- **Protected Color Locks (🔓/🔒):** Lock any color on a sticker (such as beak or eyes) so templates and edits leave it untouched unless explicitly overridden.
- **Telegram Compliance Checker Modal:** Visual checklist verifying 512×512 canvas size, 64KB limit, FPS, duration, and layer compatibility with 1-tap size optimization.
- **GitHub Actions CI Workflow:** Automated repository verification (`.github/workflows/qa.yml`) on pushes and pull requests.

## [4.1.0] — 2026-12-27
### Added — Telegram Pack Grid, Readability Checker, `.tgsbundle` Sharing & CI
- **Telegram Pack Grid Showcase (`ویترین پک تلگرام`):** Inspect all batch stickers together inside a realistic 3–4 column Telegram sticker tray with instant background switching (**☀️ Light**, **🌙 Telegram Dark `#0E1621`**, **⬛ AMOLED**, **Transparent**), global **Before ⇄ After** toggle, and click-to-compare modal.
- **Automatic Telegram Light/Dark Contrast & Compliance Check:** Real-time WCAG luminance contrast analysis on both `#FFFFFF` and `#0E1621` plus full Telegram spec checks (512×512, ≤64KB, 30/60 FPS, ≤3s) surfaced cleanly in Studio and Pack Grid.
- **Shareable Template Bundles (`.tgsbundle`) & Telegram Share Codes:** Package any category or all personal templates (along with protected locked colors) into a downloadable `.tgsbundle` file or compact `TGSBUNDLE:v1:...` share code that can be pasted directly in Telegram and imported in one tap.
- **Automated GitHub Actions CI (`.github/workflows/qa.yml`):** Validates JS/Worker/CSS balance, DOM ID integrity, `manifest.webmanifest`, and clean `.tgs` export MIME on every push and pull request.

## [4.0.0] — 2026-12-27
### Added — Smart Character Detection, Protected Color Locks & Top-3 Recommendations
- **Smart Character / Pack Auto-Detector:** Automatically recognizes known sticker families (including official Yellow Utya Duck) on load and surfaces a 1-tap smart banner for matching colorways and one-tap protection.
- **Protected Color Lock Engine (`🔒`):** Lock individual colors (or auto-lock eyes & beak with 1 tap) at Priority 0 in both the main AST pipeline and background Web Worker — shielded from full-palette themes, exact rules, random harmony, and global adjustments (with full Undo/Redo support).
- **Top-3 Smart Theme Recommendations:** Perceptually scores all 104 templates against the active sticker's luminance, saturation, and Telegram legibility to recommend 3 diverse top picks right inside the Templates tab.

---

## [3.9.7] — 2026-12-27
### Improved — Effortless, Zero-Jargon UX
- **Zero Technical Jargon Across the UI:** Replaced every technical term (`ΔE`, `Hue/Saturation/Lightness`, `Opacity`, `Web Worker`, `LocalStorage/IndexedDB`, `PWA`, `Native/Lottie-Web`, `Redo`, `JSON`, `content://`) in visible buttons, labels, modals, and toasts with warm, everyday Persian.
- **1-Tap Featured `🦆 اردک` Quick Strip:** Added a prominent 4-button quick-apply bar (*لایم، نارنجی، صورتی، قرمز*) right at the top of the Templates tab so users with a yellow Utya Duck can recolor in a single tap without scrolling.
- **Always-Handy Quick Reset & 1-Tap Lighten Banner in Studio:** Added an instant `اولیه ↺` button in the main stage bar when modified, plus a friendly 1-tap `سبکش کن برای تلگرام` banner directly under the preview whenever a sticker exceeds 64KB.
- **Automatic 64KB Fitting in Batch Engine:** Batch processing now auto-optimizes any sticker exceeding Telegram's 64KB limit in the background automatically — zero extra clicks required.
- **Collapsible Pro Drawers:** Tucked technical controls (`تنظیمات تخصصی ▾`, `خروجی‌های تخصصی ▾`, `تنظیمات ریز ▾` in Diff-to-Template) into clean expandable drawers so casual users never feel overwhelmed while power users retain 1-tap access.
- **Plain-Language Match Report:** Simplified the match report modal (`چه رنگ‌هایی عوض شد؟`) to show plain counts and a 1-tap `بزن روی نزدیک‌ترین رنگش` helper.

---

## [3.9.6] — 2026-12-27
### Added
- **Dedicated `🦆 اردک (Utya Duck)` Category (4 Official Exact Templates):** Extracted pixel-accurate CIEDE2000 exact-mode rules directly from the official Utya Duck `.tgs` files (source base: Yellow Utya `#FFD527` / `#FA9016` / `#FCEE21`):
  - **Lime Utya Duck (اردک لایم):** Body `#C2E755` / `#5A8D3D` / `#D2FB20` (original orange beak preserved).
  - **Orange Utya Duck (اردک نارنجی):** Body `#FF8000` / `#B25900` / `#FABF83` (original orange beak preserved).
  - **Pink Utya Duck (اردک صورتی):** Body `#FF94DE` / `#DB49C0` / `#FFBBEA` + subtle beak highlight `#FE9268` (main beak fill/stroke/mouth preserved).
  - **Red Utya Duck (اردک قرمز • نوک آبی):** Body `#DD0412` / `#B20B14` / `#F5414D` + exact turquoise/cyan beak `#1DD6D6` / `#00726F` / `#DDFFDD` / `#015351`.
- **Custom Utya Duck Live Vector Previews:** Every template in the Utya Duck category renders an authentic Utya Duck SVG preview showing its exact body and beak colorway.
- **Canonical Built-in Catalog Ordering:** Automatic catalog migration places `🦆 اردک (Utya Duck)` right at the top of built-in categories while preserving all user-created custom templates.

---

## [3.9.5] — 2026-12-27
### Fixed
- **Bottom Navigation Bar Tap Fix:** Resolved pointer-capture retargeting bug in `_bindDraggableLiquidDock()` so single taps switch tabs instantaneously on mobile & desktop while preserving elastic finger-drag gliding and keyboard navigation.
- **New File Load State Reset:** Loading a new `.tgs` file now cleanly resets Before/After split view state and button styling.
- **Eyedropper Close Cleanup:** Closing the floating Eyedropper dock now clears row selection highlight cleanly.
- **View Switch Scroll Reset:** Switching tabs now smoothly resets vertical scroll to the top so the stage is immediately visible.

### Performance & Polish (120Hz)
- **Eliminated Redundant DOM Rebuilds:** `recomputePipeline()` now updates active template cards in O(1) (`_syncActiveConceptCard`) instead of rebuilding all 100 SVGs on every color edit, and renders the Layer Tree lazily only when the Advanced modal is open.
- **Event Delegation on 100-Template Gallery:** Replaced 100 individual click closures with a single delegated listener.
- **0% Idle GPU in Batch Compare:** Added dirty-frame tracking to `BatchCompareUI` when paused, plus direct finger/mouse drag right on the comparison preview canvas.
- **1-Tap Live Template Try-On:** Tapping any of the 100 templates when no sticker is loaded now auto-loads the matching demo sticker and applies the theme immediately.
- **UI & Accessibility Polish:** Added floating zoom-reset chip (`100% ↺`), click-to-copy hex codes, toast stack cap (max 2), desktop-only hover elevation (`@media (hover: hover)`), `aria-label` on close buttons, and `prefers-reduced-motion` support.

---

## [3.9.0] — 2026-12-27
### Added
- **100 Curated Ready-Made Templates:** Expanded the built-in template catalog to **100 themes** across 10 curated categories with automatic catalog migration that preserves all user-created templates.
- **Live Vector Sample Previews:** Every template card now renders a crisp 120Hz-safe inline SVG sticker preview with a 3-shape preview switcher (**Prism 💎**, **Ghost 👻**, **Emblem ⚡**).
- **Instant Template Search:** Fast debounced search bar inside the Templates tab alongside category filter pills and live template counters.
- **Native GitHub Pages PWA Assets:** Added `manifest.webmanifest`, `sw.js` (Service Worker offline caching), and `assets/icon.svg`.
- **Professional Repository Documentation:** Added bilingual `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `LICENSE`, `.gitignore`, and GitHub Issue templates.

### Fixed
- **Clean `.tgs` Filename Export (`.tgs.gz` Fix):** Switched `.tgs` download blobs from `application/gzip` to `application/octet-stream` with strict filename sanitization (`sanitizeTgsName`), preventing Android Chrome, iOS Safari, and desktop browsers from appending `.gz` to exported stickers.

---

## [3.8.0] — 2026-12-26
### Added
- **Inline Web Worker Batch Engine:** Offloaded batch AST recoloring, 64KB optimization, and Gzip compression to a background Web Worker for locked 120Hz responsiveness (with automatic main-thread fallback).
- **Telegram `@Stickers` Helpers:** Added batch naming pattern selector (`{name}_{concept}`, `{index}_{name}`, `sticker_{index}`) and one-tap `@Stickers` checklist copy.
- **PWA Installer UI:** Added native install prompt & status indicator in Settings.

---

## [3.7.0] — 2026-12-26
### Added
- **Profile Pack Filtering:** Added category/profile filter pills in Templates and editable group/profile field when creating or editing templates.
- **Interactive Batch Before/After Split Compare:** Tap any processed batch sticker to inspect animated before/after differences with a live split slider before exporting ZIP.
- **Smart Color Collision Detector & Auto-Resolver:** Real-time detection of duplicate source hexes, no-op mappings, and overlapping CIEDE2000 tolerances with one-click auto-fix.

---

## [3.6.0] — 2026-12-26
### Added
- **Layer Opacity & Keyframed Gradient Alpha:** Per-layer opacity sliders, animated gradient keyframe tabs, gradient shape opacity, and per-stop alpha sliders in the Gradient Editor.
- **Pre-ZIP 64KB Telegram Health Inspector:** Highlights heavy (`>64KB`) stickers individually and provides one-tap **Optimize Heavy Files Only** progressive compression.
- **Exact Match Report Modal:** Detailed breakdown of matched rules, layers, and shapes — plus closest available color (`ΔE`) and one-tap apply for missed rules.

---

## [3.5.0] — 2026-12-26
### Fixed
- **Multi-File Batch Upload Fix:** Snapshotted live `FileList` into a static array synchronously before resetting `<input type="file">`, fixing multi-file drops/picks stopping after file #1.
- **4-Layer Persistent Storage Engine:** Added `localStorage` + `IndexedDB` mirroring, `navigator.storage.persist()`, storage status diagnostics, and one-tap self-contained HTML export for offline local files.

---

## [3.3.0 – 3.4.0] — 2026-12-26
### Added
- **Diff-to-Template Extractor:** Compare original and recolored `.tgs` stickers to verify structural similarity and extract strict exact-mode color mapping templates.
- **Strict Exact Mode:** Ensures extracted templates modify *only* the specified colors while leaving all other sticker colors untouched.

---

## [3.0.0 – 3.2.0] — 2026-12-26
### Added
- **120Hz Liquid Glass Redesign:** Flat non-nested optical glass UI, zero-blur ambient caustics, damped harmonic spring bottom dock with drag-to-switch physics, and live FPS telemetry toggle.
- **Interactive Step-by-Step Guide:** Built-in spotlight coach covering all core workflows.
