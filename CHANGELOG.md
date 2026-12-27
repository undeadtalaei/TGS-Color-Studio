# Changelog

All notable changes to **TGS Color Studio** are documented in this file.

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
