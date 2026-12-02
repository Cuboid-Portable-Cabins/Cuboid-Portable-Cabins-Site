# UI Mockups & Visual Designs

High-fidelity visual design mockups, production screen prototypes, interactive product details interfaces, and graphic design assets for **Cuboid Portable Cabins**.

---

## Deliverables in this Suite

### 1. `home-page-design.html` (Interactive Home Page Mockup)
- **Interactive Product Details Modal / Quick View**:
  - Clicking **"View Details"** or the image on any product card launches an interactive, glassmorphic modal window.
  - Multi-view 8K gallery with thumbnail switcher (Isometric Exterior, Executive Interior, Chassis Fabrication, On-Site Deployment).
  - Technical specification tabs:
    - 🏗️ Chassis & Structure (ISMC 100mm channel, corner castings, anti-corrosion primer)
    - 🛡️ Wall & Roof Thermal Panels (50mm/80mm PUF, PPGI sheets, fire rating)
    - ⚡ Concealed Electricals & DB (Schneider MCBs, LED fixtures, AC point)
    - 🚪 Doors, Windows & Flooring (Marine plywood, heavy vinyl, aluminium sliding glass)
  - Quick action to auto-scroll and configure the cabin in the 3D Price Calculator.
  - One-tap WhatsApp Quote generator with pre-composed specification inquiry.
  - Keyboard accessible (`Esc` to close, `←` / `→` arrow keys to cycle between cabins).
- **Interactive 3D CAD Wireframe Engine**: Zero-dependency HTML5 Canvas rotating 3D cabin model with Solid, X-Ray, and Exploded view modes.
- **Dynamic Cabin Price Calculator**: Real-time pricing with transport radius and modular add-on toggles.
- **Architectural Bento Lookbook & Trust Stats**: High-resolution gallery and manufacturing credentials.

### 2. `product-detail.html` (Dedicated Product Specification Page)
- Implements **Page 3: Product Details Page** from `wireframe-specifications.md`.
- **Dynamic Cabin Loader via URL Parameters**:
  - `product-detail.html?id=prod-1` — Standard Office Cabin (20ft × 10ft)
  - `product-detail.html?id=prod-2` — Security Guard Cabin (8ft × 6ft)
  - `product-detail.html?id=prod-3` — Accommodation Unit / Bunkhouse (30ft × 10ft)
  - `product-detail.html?id=prod-4` — Premium Fitted Office (20ft × 10ft)
  - `product-detail.html?id=prod-5` — Double-Unit Site Office (40ft × 10ft)
  - `product-detail.html?id=prod-6` — Portable Toilet & Sanitary Block (10ft × 8ft)
- **Live Specification Customizer**: Toggle PUF thickness (50mm vs 80mm), acoustic ceiling fit-outs, and attached restrooms with instantaneous live rate recalculation.
- **2D AutoCAD Floorplan Schematic**: Dimensional layout diagrams showing door swings, window spans, joist intervals, and usable area.
- **Full Tabbed Engineering Matrix**: Structural steel standards (IS 2062), thermal conductivity (U-values), FRLS copper electrical specs, and crane rigging ratings.
- **Related Cabin Variants**: 3 recommended alternatives with functioning detail links.

### 3. `about.html` (Dedicated About Us & Manufacturing Story Page)
- Implements **Page 5: About Us Page** from `wireframe-specifications.md`.
- **Company Story & Leadership**: Official note and structural integrity commitment from Managing Director Alquam Shibli.
- **3-Step Fabrication Process Walkthrough**:
  1. *Heavy Steel Chassis Fabrication*: 100mm ISMC steel welding, ISO 1161 corner casting integration, and dual-coat zinc-phosphate primer.
  2. *Thermal PUF Panel Enclosure*: Tongue-and-groove 50mm/80mm PUF panels with 0.50mm PPGI weather sheeting.
  3. *Fit-out, Wiring & QA Check*: FRLS copper wiring, Schneider MCB boards, marine plywood decking, and 30-point pre-dispatch audit.
- **Standards & Certifications**: ISO 9001:2015 certified, IS 2062 Grade steel framing, Class B1 flame retardant (IS 12436), and FRLS electrical wiring.
- **Foundational Pillars & Factory Gallery**: Rapid 7–10 day dispatch, 100% relocatability, thermal resistance, and 10-year chassis warranty.

---

## Assets Directory (`./assets/`)
Contains 11 high-resolution images:
- `office_cabin_card_1792775020648.jpg`
- `security_cabin_card_1792774970293.jpg`
- `accommodation_cabin_card_1792774985088.jpg`
- `cabin_interior_1792774996871.jpg`
- `cabin_exterior_modern.jpg`
- `cabin_luxury_interior.jpg`
- `cabin_architectural_night.jpg`
- `cabin_fabrication_hub.jpg`
- `cabin_site_crane.jpg`
- `hero_cabin_main_1792774955322.jpg`
- `project_gallery_site_1792775037990.jpg`
