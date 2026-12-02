# Cuboid Portable Cabins — Official Static Website

Production static website for **Cuboid Portable Cabins**, built with Astro 5, Three.js 3D CAD Layer Inspector, Vanilla CSS, and interactive workflows (Price Calculator, 14-Model QuickView & Detail pages, and direct WhatsApp quote inquiry).

---

## 🚀 GitHub Pages Deployment

Configured via [`astro.config.mjs`](./astro.config.mjs) (`base: '/Cuboid-Portable-Cabins-2026'`) and [`../.github/workflows/deploy.yml`](../.github/workflows/deploy.yml):
- Pushing to `main` automatically runs `npm ci`, `npm run build`, `npm run test:audit`, and deploys `./dist` to GitHub Pages.
- Ensure **Settings → Pages → Source** is set to **GitHub Actions** in the GitHub repository.

---

## 🏗️ Building for Production

### Quick 1-Click Build (Windows)
Double-click `build.bat` in this directory or run from CMD:
```cmd
build.bat
```

### PowerShell Build (with Optional Clean & Packaging)
```powershell
# Standard production build
.\build.ps1

# Clean previous build
.\build.ps1 -Clean
```

### Standard NPM Commands
```bash
# Install dependencies
npm.cmd install

# Start local development server (http://localhost:4321/Cuboid-Portable-Cabins-2026/)
npm.cmd run dev

# Build production static site to ./dist
npm.cmd run build

# Clean and rebuild
npm.cmd run build:clean

# Run static asset & internal link integrity audit (20 pages)
npm.cmd run test:audit

# Preview production build locally
npm.cmd run preview
```

> **Note for Windows PowerShell:** Always use `npm.cmd` or the provided `build.bat`/`build.ps1` to prevent PowerShell script execution policy errors with `npm.ps1`.

---

## 📁 Build Artifacts & Output

Running the build produces:
- **`dist/`**: 100% pre-rendered static HTML/CSS/JS site (20 pages)
  - `dist/index.html`: Home page
  - `dist/about/index.html`: About Us & MD Message
  - `dist/calculator/index.html`: Interactive Price Calculator
  - `dist/contact/index.html`: Contact & inquiry portal
  - `dist/products/index.html`: 14-model catalogue with category filtering
  - `dist/products/[slug]/index.html`: 14 dedicated product specification pages
  - `dist/_astro/`: Optimized JS and CSS assets

---

## 📐 Project Structure

```text
cuboid-website/
├── build.bat                   # 1-click Windows batch build script
├── build.ps1                   # PowerShell build script (supports -Clean, -Zip)
├── public/                     # Static brand assets, showcase photos, 4K videos & favicons
├── src/
│   ├── components/             # Reusable Astro UI components
│   │   ├── CabinMediaShowcase.astro
│   │   ├── CadViewer.astro
│   │   ├── EmptyMediaFrame.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── PriceCalculator.astro
│   │   ├── ProductCard.astro
│   │   └── ProductQuickViewModal.astro
│   ├── data/
│   │   └── products.ts         # Specifications for all 14 modular models
│   ├── layouts/
│   │   └── BaseLayout.astro    # Common layout, SEO metadata, fonts
│   ├── pages/                  # Page routes
│   │   ├── about.astro
│   │   ├── calculator.astro
│   │   ├── contact.astro
│   │   ├── index.astro
│   │   └── products/
│   ├── scripts/                # Client-side scripts & animations
│   ├── styles/                 # Brand design tokens & global CSS
│   └── utils/                  # Base-path URL helper for GitHub Pages
├── astro.config.mjs
├── audit-dist.cjs
└── package.json
```
