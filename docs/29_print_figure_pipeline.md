# Print-Ready Figure Pipeline (Future — Do Not Action Yet)

> **Status:** PARKED. Revisit after Cognella proposal (Dec 4) and grad applications (Jan 15) are submitted.
> **Purpose:** Code-to-print academic figure production for textbook/handbook clients (Cognella, Routledge).

---

## Recommended CLI Stack (Terminal-Native, No Adobe Required)

| Layer | Tool | What It Does | Install |
| :--- | :--- | :--- | :--- |
| **Conceptual Diagrams** | `d2` (Terrastruct) | Declarative flowcharts, frameworks, matrices with auto-layout (`elk`/`dagre`). Superior to Mermaid for print. | `curl -fsSL https://d2lang.com/install.sh \| sh` |
| **Math/Grid Diagrams** | `typst` + `CeTZ` | Exact grid alignment, multi-panel matrices, embedded equations. Compiles in ms to vector PDF/SVG. | `cargo install typst-cli` or binary |
| **Data Charts** | `matplotlib` + `seaborn` (Python) | Statistical plots, bar charts, regression lines. Lock styles via `.mplstyle`. | `pip install matplotlib seaborn` |
| **Print Normalization** | `inkscape` CLI | Outline fonts (`--export-text-to-path`), set dimensions, export SVG/EPS/TIFF. | `sudo pacman -S inkscape` |
| **Raster-to-Vector** | `vtracer` (Rust) | Trace clean line art PNGs into crisp SVG vector paths. | `cargo install vtracer` |
| **PDF Proof Rendering** | `poppler` (`pdftoppm`) | Render 300 DPI PNG proofs for visual QA. | `sudo pacman -S poppler` |

## Project Structure (Per Client Book)

```
book-figures/
├── CLAUDE.md                    # Hard publisher rules & build commands
├── styles/
│   ├── d2-theme.d2              # Locked palette, stroke widths, font family
│   └── scholarcrafted.mplstyle  # Locked chart typography & sizing
├── src/
│   ├── fig_01_01.d2             # Declarative source for Figure 1.1
│   └── fig_02_03.py             # Python source for Figure 2.3
├── build/proofs/                # High-res PNGs for visual QA
└── dist/                        # Final press-ready .svg / .eps / .tiff
```

## Publisher Constraints (Routledge / Cognella Defaults)

- **Print Width:** Single-column `3.25in` (82mm) or full-page `5.5in` (140mm)
- **Typography:** Arial/Helvetica, 8–10pt at final print size, never below 7pt
- **Line Weights:** Minimum `0.5pt` stroke (above Routledge's `0.3pt` floor)
- **Color:** Default grayscale-safe (#FFF, #F2F2F2, #D9D9D9, #404040, #000) unless contract includes color plates
- **Fonts:** Always outline via `inkscape --export-text-to-path` before delivery

## Build & Verify Script (Single Command)

```bash
#!/bin/bash
# render.sh — compile, normalize, proof, self-check
SRC="$1"
BASE=$(basename "$SRC" .d2)
d2 --layout=elk --pad=20 "src/${SRC}" "build/${BASE}_raw.svg"
inkscape "build/${BASE}_raw.svg" --export-text-to-path --export-plain-svg --export-filename="dist/${BASE}.svg"
inkscape "dist/${BASE}.svg" --export-dpi=300 --export-filename="build/proofs/${BASE}.png"
echo "Proof: build/proofs/${BASE}.png — inspect before delivering."
```

## When to Activate

- After landing first textbook client with 10+ figures (e.g., Micah's Cognella textbook chapters)
- Package as ScholarCrafted "Ancillary & Figure Production" upsell ($500–$1,500 per chapter set)
