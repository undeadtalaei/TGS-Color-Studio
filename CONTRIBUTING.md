# Contributing to TGS Color Studio

Thanks for your interest in improving **TGS Color Studio**!

## Architecture Principles
1. **Zero Build Step & Single-File Core:** `index.html` must remain directly runnable in any modern browser with zero bundler required.
2. **Locked 120Hz Performance:** Avoid nested `backdrop-filter` blur passes, layout-thrashing animations (`width`/`left`), or synchronous main-thread heavy work during playback/scrolling.
3. **Telegram `.tgs` Spec Compliance:** Never break 512×512 canvas fidelity, Gzip validity, or clean `.tgs` file extensions (`application/octet-stream` for downloads).
4. **Non-Destructive Pipeline:** All edits should remain undoable via `NS.Store.pushHistory()` and preserve `originalLottie`.

## How to Submit a Pull Request
1. Fork the repository and create a descriptive branch (`feat/...` or `fix/...`).
2. Test your changes on both desktop and mobile viewports (including Light/Dark themes and Turbo Glass mode).
3. Update `CHANGELOG.md` under a new section describing your changes.
4. Open a Pull Request with a clear summary and screenshots/GIFs if UI behavior changed.
