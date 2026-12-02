# Cuboid Portable Cabins — Brand Kit & Guidelines

**Brand Name:** Cuboid Portable Cabins  
**Industry:** Modular Buildings, Portable Cabins, Prefabricated Infrastructure  
**Version:** 1.0 (October 2026)  
**Maintained By:** Design & Development Team  

---

## 1. Brand Identity & Core Values

Cuboid Portable Cabins manufactures and delivers durable, precision-engineered portable cabins, site offices, accommodation containers, and sanitary units. The brand identity conveys:

- **Structural Strength & Reliability:** Robust engineering built for harsh industrial environments.
- **Architectural Modernity:** Clean lines, functional aesthetics, and modular adaptability.
- **Customer Accessibility:** Fast quotation response, transparent pricing, and direct communication (WhatsApp-first enquiry workflow).

---

## 2. Official Logo Variations

The logo features a distinctive 3D isometric cabin structure paired with high-impact geometric typography ("CUBOID") and a clean modern sans-serif subtitle ("Portable Cabins").

### Logo Files in Repository

| Variation | Background | Usage | File Link |
| :--- | :--- | :--- | :--- |
| **Horizontal Primary** | Light / White | Header navigation, official stationery, email signatures | [cuboid-logo-horizontal-light.jpg](file:///d:/Documents/Cuboid%20Portable%20Cabins/branding/logos/cuboid-logo-horizontal-light.jpg) |
| **Horizontal Reverse** | Dark Slate | Dark theme headers, hero sections, outdoor signage | [cuboid-logo-horizontal-dark.jpg](file:///d:/Documents/Cuboid%20Portable%20Cabins/branding/logos/cuboid-logo-horizontal-dark.jpg) |
| **Stacked Primary** | Light / White | Square/portrait formats, social avatars, marketing flyers | [cuboid-logo-stacked-light.jpg](file:///d:/Documents/Cuboid%20Portable%20Cabins/branding/logos/cuboid-logo-stacked-light.jpg) |
| **Stacked Reverse** | Dark Slate | Dark backgrounds, footer brand block, mobile app splash | [cuboid-logo-stacked-dark.jpg](file:///d:/Documents/Cuboid%20Portable%20Cabins/branding/logos/cuboid-logo-stacked-dark.jpg) |

### Logo Clear Space & Minimum Sizes

- **Clear Space:** Maintain a minimum margin around the logo equal to the height of the letter **"C"** in CUBOID. No text, imagery, or page edges should intrude into this zone.
- **Minimum Digital Width:**
  - Horizontal variant: **160px** wide on desktop, **120px** wide on mobile.
  - Stacked variant: **100px** wide.
  - Icon-only mark: **32px** (favicon / app icon).

### Logo Misuse Rules
1. **Do not alter colors:** Do not tint or apply arbitrary gradients to the cabin or wordmark.
2. **Do not distort:** Never stretch, skew, or rotate the logo.
3. **Ensure contrast:** Never place the dark navy wordmark on a dark slate background, or the white wordmark on a pure white background.

---

## 3. Brand & UI Color Palette

The color system is derived directly from the physical materials and reflections of the Cuboid portable cabin mark: dark industrial steel, medium window glass blue reflections, architectural grey paneling, and pure whites. All tokens are formalized in [tokens.css](file:///d:/Documents/Cuboid%20Portable%20Cabins/branding/brand-guidelines/tokens.css).

### Light Theme (Primary UI)

| Role | Color Name | Hex Code | RGB | Derivation & UI Application |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Base** | Brand Navy | `#14223B` | `rgb(20, 34, 59)` | Wordmark color. Used for headings, primary buttons, and navbar. |
| **Primary Light** | Window Glass Blue | `#46749F` | `rgb(70, 116, 159)` | Cabin window reflection. Secondary buttons, tags, active indicators. |
| **Accent / CTA** | Deep Marine Blue | `#1E436A` | `rgb(30, 67, 106)` | High-priority CTAs ("Get Quote", "Calculate Price", WhatsApp buttons). |
| **Background** | Pure White | `#FFFFFF` | `rgb(255, 255, 255)` | Page canvas background and card surfaces. |
| **Section Alt** | Light Panel Grey | `#F4F5F7` | `rgb(244, 245, 247)` | Alternate section backgrounds, table headers, form inputs. |
| **Border / Line** | Light Slate Border | `#E2E8F0` | `rgb(226, 232, 240)` | Card borders, dividers, table outlines. |
| **Text - Heading** | Brand Navy | `#14223B` | `rgb(20, 34, 59)` | H1, H2, H3 typography with strong contrast. |
| **Text - Body** | Dark Slate | `#26292C` | `rgb(38, 41, 44)` | Paragraph copy, product description text, labels. |
| **Text - Muted** | Neutral Slate | `#64748B` | `rgb(100, 116, 139)` | Secondary captions, timestamps, disclaimers. |

### Dark Theme (Premium / Industrial Accent UI)

| Role | Color Name | Hex Code | RGB | UI Application |
| :--- | :--- | :--- | :--- | :--- |
| **Background** | Dark Slate | `#26292C` | `rgb(38, 41, 44)` | Dark theme body canvas, hero container backgrounds. |
| **Surface** | Deep Charcoal | `#1D1F22` | `rgb(29, 31, 34)` | Navbars, modals, drawer surfaces. |
| **Card Surface** | Slate Card | `#303438` | `rgb(48, 52, 56)` | Elevated cards, product grid containers, calculator panels. |
| **Primary Accent**| Soft Glass Blue | `#46749F` | `rgb(70, 116, 159)` | Primary highlights, badge borders, active tabs. |
| **CTA Accent** | High White | `#FFFFFF` | `rgb(255, 255, 255)` | Inverted high-contrast CTA buttons on dark cards. |
| **Text - Heading** | Crisp White | `#FFFFFF` | `rgb(255, 255, 255)` | Headings on dark backgrounds. |
| **Text - Body** | Off-White Slate | `#F4F5F7` | `rgb(244, 245, 247)` | Readable body text with gentle contrast. |
| **Text - Muted** | Cool Grey | `#9CA3AF` | `rgb(156, 163, 175)` | Secondary labels, subtext, disclaimers. |

---

## 4. Typography System

### Typeface Selection

1. **Headings & Display Typography:**  
   **Outfit** or **Cabinet Grotesk** (Google Font fallback: `system-ui, -apple-system, sans-serif`)  
   - Modern, geometric, structural feel that matches the square corner aesthetic of portable cabins.
   - Weights: `600 Semi-Bold`, `700 Bold`, `800 Extra-Bold`.

2. **Body & Technical Specs:**  
   **Inter** or **Plus Jakarta Sans**  
   - Exceptional legibility at small sizes for dimension tables, specifications, and calculator fields.
   - Weights: `400 Regular`, `500 Medium`, `600 Semi-Bold`.

3. **Numeric & Price Displays:**  
   **Outfit** / **Inter** with tabular lining figures (`font-variant-numeric: tabular-nums`).

### Type Scale

| Level | Size | Line Height | Weight | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display H1** | `40px` – `48px` | `1.15` | `700 Bold` | Hero section main banner |
| **Page H2** | `30px` – `36px` | `1.25` | `700 Bold` | Section titles ("Our 36 Products", "Price Calculator") |
| **Card H3** | `20px` – `24px` | `1.30` | `600 Semi-Bold`| Product card titles, modal headings |
| **Subhead H4** | `16px` – `18px` | `1.40` | `600 Semi-Bold`| Specification section headers, filter groups |
| **Body Large** | `16px` – `18px` | `1.50` | `400 Regular` | Hero lead text, intro summaries |
| **Body Standard**| `14px` – `15px` | `1.55` | `400 Regular` | Product descriptions, terms, specs |
| **Caption / Small**| `12px` – `13px` | `1.50` | `500 Medium` | Disclaimers, dimension tags, badges |

---

## 5. UI Components & Interaction Principles

### Buttons & Interactive CTAs

```text
[ Primary CTA: "Get WhatsApp Quote" ]
- Background: #1E436A (Light) / #FFFFFF (Dark)
- Text: #FFFFFF (Light) / #26292C (Dark)
- Border-Radius: 0px (pure 90° engineered sharp box corners — zero rounded curves)
- Hover: Elevation shadow + brightness adjustment

[ Secondary CTA: "Explore 36 Products" ]
- Background: #F4F5F7 (Light) / #303438 (Dark)
- Text: #14223B (Light) / #FFFFFF (Dark)
- Border: 1px solid #E2E8F0 (Light) / #46749F (Dark)
- Border-Radius: 0px

[ Action CTA: "Calculate Price" ]
- Background: #14223B (Brand Navy)
- Text: #FFFFFF
- Border-Radius: 0px
- Icon: Calculator icon prefix
```

### Corner Geometry & Shadows
- **Border Radius (Modular Cuboid Architecture):**
  - Micro (Badges, tags): `0px` (Clean laser-cut corners)
  - Components (Buttons, inputs): `0px` (Strictly rectangular)
  - Cards & Containers: `0px` (Engineered steel chassis form)
  - Modals & Viewports: `0px` (Flush geometric joint lines)
- **Shadows:** Clean, subtle architectural drop shadows avoiding blurry smudges:
  - Subtle: `0 1px 3px rgba(20, 34, 59, 0.08)`
  - Elevated Card: `0 4px 12px rgba(20, 34, 59, 0.08), 0 1px 2px rgba(20, 34, 59, 0.04)`
  - Hover: `0 10px 24px rgba(20, 34, 59, 0.12)`

---

## 6. Imagery & Photography Guidelines

1. **Clear Exterior Angles:** Photos of cabins must show standard isometric, 3/4 perspective, or clean front elevation.
2. **True Color Representation:** Accurate representation of sheet metal paint (Off-White, Blue, Grey) without heavy Instagram-style filters.
3. **Interior Photography:** Well-lit shots displaying false ceilings, vinyl flooring, electrical switches, windows, and doors.
4. **Dimension Overlays:** Where possible, overlay clear dimension callouts (e.g., `20ft × 10ft × 8.5ft`).
