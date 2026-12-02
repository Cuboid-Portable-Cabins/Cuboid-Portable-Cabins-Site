# Cuboid Portable Cabins — Project Repository & Asset Structure

Welcome to the project asset and documentation repository for **Cuboid Portable Cabins**.

## Directory Structure

```text
├── branding/
│   ├── brand-guidelines/    # Brand kit, color schemes, typography, logo usage rules
│   └── logos/               # Primary & secondary logos, icons, favicons, vector assets
├── cuboid-website/          # Production Static Website (Astro 5 + Three.js CAD + Vanilla CSS)
│   ├── dist/                # Pre-rendered static HTML distribution (20 pages, gitignored)
│   ├── src/                 # Components, pages, layouts, 14-model catalogue data, tokens
│   └── public/              # Public brand assets, showcase photos, 4K videos & favicons
├── .github/workflows/       # GitHub Actions workflow for automated GitHub Pages deployment
├── design/
│   ├── wireframes/          # Low-fi & high-fi wireframes, prototype suite (index.html)
│   └── mockups/             # High-fidelity mockups & UI exports
├── docs/
│   ├── requirements/        # Functional specifications, PRDs, deliverables tracker
│   └── technical/           # Technical specifications, Astro architecture guides
├── licenses/                # Commercial licenses, font licenses, legal agreements
├── build.bat                # 1-click build launcher for cuboid-website
├── build.ps1                # PowerShell build launcher for cuboid-website
├── index.html               # Application suite root launcher (links to website & prototypes)
└── README.md                # Project root overview
```

## GitHub Pages Deployment

This repository includes `.github/workflows/deploy.yml` configured for **GitHub Pages** (`https://cuboid-portable-cabins.github.io/Cuboid-Portable-Cabins-Site/`):

1. In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Push to the `main` branch — the workflow builds `cuboid-website`, runs `npm run test:audit`, and publishes `cuboid-website/dist`.

> To switch to a root custom domain later, set `SITE_URL` / `SITE_BASE=/` in `cuboid-website/astro.config.mjs`.

## Quick Build Instructions

To build the static website locally from the root folder:

- **Windows Batch (Double-click or CMD):**
  ```cmd
  build.bat
  ```

- **PowerShell:**
  ```powershell
  .\build.ps1 -Clean
  ```

The generated static website is output to `cuboid-website/dist/`.

## Quick Reference

| Directory | Purpose | Typical Formats |
| :--- | :--- | :--- |
| `branding/logos/` | Brand marks, logotypes, app icons, favicons | `.svg`, `.png`, `.eps`, `.ai`, `.ico` |
| `branding/brand-guidelines/` | Brand kit, colors, font guides, styling manuals | `.pdf`, `.md`, `.ai` |
| `design/wireframes/` | Structural layouts, UX wireframes, schematic flows | `.fig`, `.sketch`, `.png`, `.pdf` |
| `design/mockups/` | Finished UI screens, component visual mockups | `.fig`, `.png`, `.jpg`, `.svg` |
| `docs/requirements/` | Project requirements, feature specs, client briefs | `.md`, `.docx`, `.pdf` |
| `docs/architecture/` | Technical design, API specs, deployment guides | `.md`, `.drawio`, `.png` |
| `licenses/` | Proof of purchase, font/stock asset licenses, legal docs | `.pdf`, `.txt`, `.md` |
