# Astro & GSAP Static Website Architecture

**Client:** Cuboid Portable Cabins  
**Framework:** Astro 4.x / 5.x + Vanilla CSS + GSAP 3  
**Output:** 100% Static HTML/CSS (Zero JS overhead where applicable)  

---

## 1. Why Astro for Cuboid Portable Cabins?

1. **Blazing Fast Load Times (Zero JS by Default):**  
   Astro generates pure pre-rendered static HTML for product catalog pages and blogs. Critical for field engineers opening the catalogue on mobile networks.
2. **Islands Architecture for GSAP:**  
   Interactive elements (the Interactive Price Calculator, category filter bar, and GSAP slide transitions) are loaded as client-hydrated islands (`client:load` / `client:idle`), preventing performance degradation.
3. **SEO Excellence:**  
   Pre-rendered static HTML gives Google instant access to meta tags, schema markup, and image `alt` texts for all 36 portable cabin listings.
4. **Hosting Portability:**  
   Can be deployed to standard Apache/Nginx cPanel hosting (client responsibility per Section 5 of proposal) or modern CDNs (Vercel, Netlify, Cloudflare Pages) with zero configuration.

---

## 2. Recommended Astro Directory Structure

```text
cuboid-website/
├── public/
│   ├── favicon.ico
│   ├── logos/                  # Clean watermark-free logos
│   └── cabins/                 # High-res photos of all 36 cabins
├── src/
│   ├── components/
│   │   ├── Header.astro        # Navigation bar & WhatsApp quick CTA
│   │   ├── Footer.astro        # Footer links & business registration
│   │   ├── ProductCard.astro   # Standardized card for 36 products
│   │   ├── PriceCalculator.astro # Interactive calculator engine
│   │   └── WhatsAppButton.astro # Floating & inline WhatsApp trigger
│   ├── layouts/
│   │   └── BaseLayout.astro    # Common HTML <head>, SEO meta, fonts & tokens.css
│   ├── pages/
│   │   ├── index.astro         # Home page (Hero, value props, featured cabins)
│   │   ├── products/
│   │   │   ├── index.astro     # 36-Product Catalogue with category filters
│   │   │   └── [slug].astro    # Dynamic detail pages for each of the 36 cabins
│   │   ├── calculator.astro    # Fullscreen Price Calculator
│   │   ├── about.astro         # About Us & MD Alquam Shibli message
│   │   └── contact.astro       # Direct contact details & map
│   └── styles/
│       ├── tokens.css          # Official brand tokens (#14223B, #46749F, #1E436A)
│       └── global.css          # Typography & layout foundations
├── astro.config.mjs
└── package.json
```

---

## 3. Integrating GSAP Animations in Astro

Add GSAP in `src/layouts/BaseLayout.astro` or import via npm:

```javascript
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Animate product cards on scroll
gsap.from('.product-card', {
  scrollTrigger: '.product-card',
  y: 30,
  opacity: 0,
  duration: 0.5,
  stagger: 0.08,
  ease: 'power3.out'
});
```

---

## 4. Setup Command

To initialize the Astro project when moving to **Milestone 3 (Functional Development)**:

```powershell
npm.cmd create astro@latest ./ -- --template minimal --no-install --no-git
```
