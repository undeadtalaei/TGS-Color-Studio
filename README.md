<div align="center">
  <img src="./assets/icon.svg" alt="TGS Color Studio Logo" width="110" height="110" />
  <h1>TGS Color Studio</h1>
  <p><strong>120Hz Liquid Glass Telegram Animated Sticker (<code>.tgs</code>) Color Editor, Diff-to-Template Extractor &amp; Web Worker Batch Engine</strong></p>

  <p>
    <a href="https://undeadtalaei.github.io/TGS-Color-Studio/">
      <img src="./assets/badges.svg" alt="TGS Color Studio Badges" width="540" />
    </a>
  </p>

  <p>
    <a href="https://undeadtalaei.github.io/TGS-Color-Studio/"><strong>Open Live Studio</strong></a> •
    <a href="#-key-features">Features</a> •
    <a href="#-100-ready-made-templates">100 Templates</a> •
    <a href="#-telegram-stickers-workflow">Telegram Guide</a> •
    <a href="#-معرفی-فارسی">نسخه فارسی</a>
  </p>
</div>

---

## ✨ Live Demo

Launch the full studio directly in your browser (mobile & desktop) with zero installation — or install it to your home screen as an offline-capable **PWA**:

👉 **[https://undeadtalaei.github.io/TGS-Color-Studio/](https://undeadtalaei.github.io/TGS-Color-Studio/)**

---

## 🚀 Key Features

| Category | Capabilities |
| :--- | :--- |
| **🎨 100 Curated Templates** | 100 built-in color palettes across **10 categories** (*Swiss Minimal, Neon Cyber, Dark Luxury, Pastel Dream, Nature, Cinema & Liminal, Gaming & Retro, Modern Brand, Seasonal, Persian & Print Art*) — each with a **live vector sticker preview** (`Prism`, `Ghost`, or `Emblem`) and instant search/filter. |
| **⇄ Diff-to-Template Extractor** | Upload an original `.tgs` and its recolored version to verify structural identity and automatically extract exact CIEDE2000 color rules (modifying *only* the changed colors while leaving all others untouched). |
| **💧 Precision Eyedropper & Loupe** | Touch-and-drag magnified pixel loupe (floats above fingertip on mobile) with perceptual **CIEDE2000** color matching directly to underlying Lottie AST nodes. |
| **⚡ Web Worker Batch Engine** | Multi-file `.tgs` upload processed off the main thread in an inline **Web Worker** — keeping UI scrolling locked at 120Hz. Includes **Before/After split compare modal** per sticker, custom naming patterns, and pure-JS **ZIP export**. |
| **📦 Telegram 64KB Auto-Fitter** | Pre-ZIP 64KB health inspector with one-tap **heavy-only progressive optimization** (precision 3 → 2 → 1 → layer-name stripping) and clean `.tgs` binary downloads (never appends `.gz`). |
| **🔍 Exact Match Report & Collision Guard** | Per-rule report showing matched layers/shapes (and closest available color with ΔE if missed), plus live color-overlap detection & one-click auto-fix. |
| **🧩 Layers, Alpha & Keyframed Gradients** | Inspect every layer, adjust layer opacity, and edit multi-stop & **animated keyframed gradients** including per-stop alpha channels. |
| **💾 4-Layer Persistent Storage & PWA** | Automatic dual persistence (**LocalStorage + IndexedDB + Storage Persist**), Service Worker offline caching (`sw.js`), plus one-click **Self-Contained HTML Export** for offline local files. |

---

## 🎨 100 Ready-Made Templates

All **100 built-in templates** come with real-time sample previews and instant search:

1. **مینیمال و سوئیسی (Swiss & Minimal)** — 10 palettes
2. **نئون و سایبر (Neon & Cyber)** — 10 palettes
3. **تاریک و لوکس (Dark & Luxury)** — 10 palettes
4. **پاستلی و رویایی (Pastel & Dreamy)** — 10 palettes
5. **طبیعت و ارگانیک (Nature & Organic)** — 10 palettes
6. **سینما و لیمینال (Cinema & Liminal)** — 10 palettes
7. **گیمینگ و رترو (Gaming & Retro)** — 10 palettes
8. **برندینگ و مدرن (Modern Brands)** — 10 palettes
9. **انرژی و فصلی (Seasonal & Vibrant)** — 10 palettes
10. **هنری و ایرانی (Persian & Print Art)** — 10 palettes

---

## ✈️ Telegram `@Stickers` Workflow

1. Open your `.tgs` file (or upload an entire pack in the **Batch / گروهی** tab).
2. Recolor manually, pick from the **100 ready-made templates**, or extract a strict rule template via **Diff-to-Template**.
3. Check the **64KB Telegram Health Bar** — if any sticker exceeds 64KB, click **Auto-Optimize Heavy Files**.
4. Download clean `.tgs` files (or a ready-to-unpack `.zip`) and copy the `@Stickers` checklist.
5. Open `@Stickers` in Telegram, send `/newanimated`, and upload your `.tgs` files as **File** (not compressed media).

---

## 🏗 Architecture

TGS Color Studio runs **100% client-side** with zero backend and zero build pipeline:

```text
TGS-Color-Studio/
├── index.html                  # Self-contained 18-module engine + 120Hz Liquid Glass UI
├── manifest.webmanifest        # PWA installation manifest
├── sw.js                       # Offline-capable Service Worker
├── assets/
│   ├── icon.svg                # Vector PWA & brand icon
│   └── badges.svg              # Self-hosted README badge strip
├── README.md                   # Documentation (EN / FA)
├── CHANGELOG.md                # Release history (v1.0 → v3.9)
├── CONTRIBUTING.md             # Contribution guidelines
├── LICENSE                     # MIT License
└── .github/ISSUE_TEMPLATE/     # Bug & Feature Request templates
```

### Internal Modules (`index.html`)
* **M01–M02:** Config, i18n, EventBus, Reactive Store, Undo/Redo History & 4-Layer Storage
* **M03–M04:** ColorMath (sRGB, HSL, CIELAB, exact CIEDE2000), Gzip TGS Codec & Pure-JS CRC32 ZIP Builder
* **M05:** Lottie AST Scanner, Non-Destructive Mutator, Diff-to-Template Extractor, Exact Match Report & Collision Resolver
* **M06–M07:** Hybrid Lottie-Web + Native Canvas2D Renderer, Above-Finger Loupe, Pinch-Zoom & Split Compare
* **M08–M10:** Concept Manager (100 built-in + custom templates), Web Worker Batch Engine & Demo Generators
* **M11–M18:** 120Hz Damped-Spring Liquid Glass UI, Step-by-Step Guide, Diff Extractor UI, PWA Manager, Batch Compare, Match Report, Telegram Pack Grid & `.tgsbundle` Share Engine

---

## ⌨️ Keyboard Shortcuts (Desktop)

| Shortcut | Action |
| :--- | :--- |
| `Ctrl / Cmd + O` | Open `.tgs` / `.json` sticker |
| `Ctrl / Cmd + S` | Export optimized `.tgs` |
| `Ctrl / Cmd + Z` | Undo |
| `Ctrl / Cmd + Shift + Z` | Redo |
| `Space` | Play / Pause animation |
| `Esc` | Close active modal |

---

## 🇮🇷 معرفی فارسی

**TGS Color Studio** یک استودیوی کامل، سریع (۱۲۰ فریم با طراحی **Liquid Glass**) و کاملاً سمت کلاینت برای ویرایش رنگ استیکرهای متحرک تلگرام (`.tgs`) است که هم روی موبایل و هم دسکتاپ بدون نیاز به نصب هیچ ابزار جانبی اجرا می‌شود.

### امکانات کلیدی نسخه ۴.۱:
* **تشخیص خودکار کاراکتر، قفل رنگ‌های محافظت‌شده (🔒) و ۳ پیشنهاد هوشمند:** شناسایی خودکار اردک زرد، قفل یک‌کلیکی چشم و نوک و پیشنهاد ۳ تم هماهنگ برای هر استیکر.
* **ویترین پک تلگرام و تست خوانایی روز/شب:** دیدن کل پک کنار هم روی پس‌زمینه روز، شب (`#0E1621`) و مشکی تلگرام + بررسی استاندارد ۶۴ کیلوبایت.
* **بسته‌های اشتراکی قالب (`.tgsbundle`) و کد اشتراک تلگرام:** ارسال و دریافت یک‌کلیکی دسته قالب‌ها با یک فایل یا کد متنی کوتاه.
* **۱۰۰ قالب آماده با پیش‌نمایش نمونه زنده:** دسته‌بندی‌شده در ۱۰ سبک مختلف با قابلیت جستجو و تغییر شکل پیش‌نمایش (کریستال 💎، کاراکتر 👻، لوگو ⚡).
* **خروجی استاندارد `.tgs` بدون پسوند اضافی `.gz`:** دانلود مستقیم با ساختار باینری سالم و آماده ارسال به ربات `@Stickers`.
* **ساخت قالب دقیق از مقایسه ۲ استیکر:** مقایسه هوشمند استیکر اصلی و رنگ‌شده و استخراج دقیق رنگ‌های تغییریافته بدون دست زدن به سایر رنگ‌ها.
* **پردازش گروهی با Web Worker:** تغییر رنگ همزمان کل پک بدون لگ، بررسی سقف **64KB تلگرام** قبل از ساخت ZIP، مقایسه زنده قبل/بعد و بهینه‌سازی خودکار فایل‌های سنگین.
* **نصب مثل اپلیکیشن (PWA) و ذخیره دائمی:** پشتیبانی از Service Worker، نصب روی صفحه اصلی گوشی و ذخیره همزمان در `LocalStorage` و `IndexedDB`.

---

## 📄 License

Released under the [MIT License](./LICENSE) © 2026 **Taha Talaei ([@undeadtalaei](https://github.com/undeadtalaei))**.


## 🤖 Telegram Mini App & Automated Pack Publishing (`v4.7.0`)

TGS Color Studio runs seamlessly both as an **offline 120Hz PWA** and as a native **Telegram Mini App** paired with [`TGS-Color-Studio-Bot`](https://github.com/undeadtalaei/TGS-Color-Studio-Bot):

* **One-Tap Pack Loading:** Send any animated `.tgs` sticker, custom emoji, `.tgs` document, or `t.me/addstickers/...` link to `@TGSColorStudioBot` to open the entire pack inside the studio.
* **In-Place Glass Picker & Live Color Morph:** Edit colors inline with 2D SV/Hue controls, smooth 340ms color transitions on stage, and Telegram Day/Night chat bubble preview.
* **Automated Telegram Pack Publishing:** Batch-recolor all stickers on-device with automatic `<64KB` optimization and publish straight to Telegram (`createNewStickerSet` / `addStickerToSet`), or send individual `.tgs` stickers directly to your Telegram chat.
* **Zero-Server Recipe Links:** Share custom color templates via `#r=...` URLs with instant apply & save.
