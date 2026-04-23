# Fresh Hands — AURA

A concept marketing site for **AURA**, an automated, touch-free handwashing apparatus for a water-scarce world. The product is based on US Patent Application Publication **US 2024/0026663 A1** ("Handwashing Apparatus," Inigo Ackland).

The design is inspired by Dyson and Toto — warm ivory base, deep charcoal dark sections, copper and aqua accents, serif display type — and positions the product for the modern hospital and sustainability markets.

## Viewing the site

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Features

- Single-file HTML site (no build step, no dependencies outside Google Fonts)
- Inline SVG product illustrations (hero unit + cross-section)
- Three languages: **English**, **Spanish**, **Arabic**
- Full RTL layout for Arabic (font stack, direction, mirrored icons)
- Language choice persisted in `localStorage`; browser locale auto-detected on first visit
- Scroll-reveal animations and animated impact counters
- Responsive from mobile to large desktop

## Structure

```
.
├── index.html              # the site (same file as aura.html)
├── aura.html               # duplicate kept for direct filename reference
├── patent/
│   ├── US_2024026663_A1.pdf    # the original patent PDF
│   ├── patent_ocr.txt          # combined OCR text of all 35 pages
│   ├── ocr-pages/              # per-page OCR (page01.txt … page35.txt)
│   └── page-images/            # 200 DPI PNG render of each patent page
└── README.md
```

## Design tokens

| Token | Value |
| --- | --- |
| Ivory base | `#F4F0E8` |
| Ink (charcoal) | `#15130F` |
| Copper accent | `#B07848` |
| Aqua accent | `#7FB0A7` |
| Display serif | Cormorant Garamond (EN/ES), Noto Serif Arabic (AR) |
| UI sans | Inter (EN/ES), Noto Sans Arabic (AR) |

## Impact claims (concept copy)

- Up to 80% less water
- Up to 70% less soap
- ~60 washes per litre
- 0g antimicrobials

These are creative marketing figures for the concept site, not engineering specifications from the patent itself.

## Patent summary

US 2024/0026663 A1 — an enclosed handwashing apparatus that applies a controlled spray of water and soap to the user's hands inside a cavity, with active drying and connected dispensing, substantially reducing the water and consumables required per wash compared with a conventional tap.

## License

Copyright © Inigo Ackland. All rights reserved.
