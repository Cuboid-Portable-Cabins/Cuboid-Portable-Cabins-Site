# Website Wireframe Specifications & Information Architecture

**Project:** Cuboid Portable Cabins Website  
**Scope:** 6 Core Page Views + Interactive Calculator + WhatsApp Get Quote Flow  
**Version:** 1.0  
**Status:** Approved for Client Presentation  

---

## 1. Information Architecture & User Flow

```mermaid
flowchart TD
    A[Visitor Lands on Website] --> B{Entry Point}
    B -->|Explore Range| C[36-Product Catalogue]
    B -->|Check Estimates| D[Interactive Price Calculator]
    B -->|Instant Connect| E[WhatsApp Direct CTA]
    
    C -->|Filter by Category| C1[Office / Site / Toilet / Container]
    C1 -->|Select Item| F[Product Detail View]
    
    F -->|View Dimensions & Specs| F1[Technical Details Table]
    F1 -->|Request Quote| G[Pre-filled WhatsApp Message]
    
    D -->|Select Dimensions & Finish| D1[Real-time Price Estimation]
    D1 -->|Proceed to Quote| G
    
    G --> H((Client Closes Sale on WhatsApp))
```

---

## 2. Page-by-Page Wireframe Blueprints

### Page 1: Home Page (`/index.html`)

```text
+-----------------------------------------------------------------------------------+
| [LOGO: Cuboid Portable Cabins]     Products   Calculator   About   Contact   [📱 WhatsApp] |
+-----------------------------------------------------------------------------------+
|  HERO SECTION                                                                     |
|  Heading: Engineered Portable Cabins Built for Indian Industries                 |
|  Subheading: Standard & Custom Modular Cabins, Site Offices, Bunkhouses & Toilets  |
|  [ Explore 36 Products ]   [ 🧮 Calculate Price ]                                 |
|  [ Graphic: Isometric Modern Cabin Illustration / Render ]                         |
+-----------------------------------------------------------------------------------+
|  KEY VALUE PROPOSITIONS (4 Columns)                                               |
|  [ 🛡️ Heavy Steel Frame ] [ ⏱️ 7-Day Delivery ] [ ❄️ Thermal Insulated ] [ 💰 Transparent Rates ] |
+-----------------------------------------------------------------------------------+
|  FEATURED CABINS CAROUSEL / GRID (4 Popular Models)                               |
|  - Standard Office Cabin (20x10 ft)         - Site Supervisor Cabin (10x10 ft)     |
|  - Portable Security Cabin (6x6 ft)         - Multi-Toilet Sanitary Unit (20x8 ft) |
|  [ View Full 36 Product Catalogue -> ]                                            |
+-----------------------------------------------------------------------------------+
|  INTERACTIVE CALCULATOR TEASER                                                    |
|  "Get Instant Estimated Pricing in 3 Steps"                                      |
|  [ Select Size ] + [ Select Interior Panel ] => [ Estimate ] => [ Get WhatsApp Quote ] |
+-----------------------------------------------------------------------------------+
|  WHY CUBOID PORTABLE CABINS (Manufacturing Highlights & Specifications)           |
|  - 100% Galvanized Base Framing                                                   |
|  - Weatherproof Rockwool / Glasswool Insulation                                   |
|  - Plug-and-Play Electrical & Plumbing Fixtures                                  |
+-----------------------------------------------------------------------------------+
|  BOTTOM CTA: "Ready to Upgrade Your Site Infrastructure?"                         |
|  [ Chat With Our Engineer on WhatsApp ]                                           |
+-----------------------------------------------------------------------------------+
|  FOOTER: Company info, Quick links, Categories, Contact Numbers, Address, Copyright|
+-----------------------------------------------------------------------------------+
```

---

### Page 2: Products Catalogue (`/products.html`)

```text
+-----------------------------------------------------------------------------------+
| [HEADER & NAVIGATION]                                                             |
+-----------------------------------------------------------------------------------+
|  PAGE TITLE: Portable Cabins Catalogue (36 Models)                                 |
|  Subtext: Browse our complete range of prefabricated modular units.               |
|                                                                                   |
|  FILTER & SEARCH BAR:                                                             |
|  [ 🔍 Search Cabin... ]                                                            |
|  Pills: [ All (36) ] [ Office Cabins ] [ Site / Security ] [ Sanitary ] [ Storage ] |
+-----------------------------------------------------------------------------------+
|  PRODUCT GRID (3 Columns × 12 Rows or Paginated)                                  |
|  +------------------------+ +------------------------+ +------------------------+ |
|  | [Cabin Thumbnail]      | | [Cabin Thumbnail]      | | [Cabin Thumbnail]      | |
|  | Standard Office 20x10  | | Executive Office 30x10 | | Security Guard 6x6     | |
|  | Cat: Office            | | Cat: Office            | | Cat: Security          | |
|  | Size: 20ft × 10ft      | | Size: 30ft × 10ft      | | Size: 6ft × 6ft        | |
|  | [View Specs] [Get Quote]| | [View Specs] [Get Quote]| | [View Specs] [Get Quote]| |
|  +------------------------+ +------------------------+ +------------------------+ |
+-----------------------------------------------------------------------------------+
|  FOOTER                                                                           |
+-----------------------------------------------------------------------------------+
```

---

### Page 3: Product Details Page (`/product-detail.html`)

```text
+-----------------------------------------------------------------------------------+
| [HEADER & NAVIGATION]                                                             |
+-----------------------------------------------------------------------------------+
|  Breadcrumbs: Home > Catalogue > Office Cabins > Standard Office Cabin 20x10      |
+-----------------------------------------------------------------------------------+
|  LEFT (Gallery 55%):                    | RIGHT (Specifications & Quote 45%):     |
|  - Main Large Isometric Image           | - Cabin Title: Standard Office Cabin    |
|  - Thumbnail Strip (Front, Side, Inside)| - Category Badge & Model Code: CP-OFF-01|
|  - Dimension Callout Badges             | - Key Dimensions: 20' L × 10' W × 8.5' H|
|                                         | - Short Description & Ideal Uses        |
|                                         | - Estimated Price Range / Starting Rate |
|                                         | - Primary CTA: [ 💬 Get Quote on WhatsApp ]|
|                                         | - Secondary CTA: [ 🧮 Customise in Calc ]|
+-----------------------------------------------------------------------------------+
|  TECHNICAL SPECIFICATIONS TABBED TABLE                                            |
|  - Structure: Heavy-duty ISMC channel base, tubular steel pillars                 |
|  - Walls: 50mm PUF / EPS insulated sandwich panels with pre-coated GI sheet       |
|  - Roof: 0.8mm corrugated GI sheet with waterproof pitch                          |
|  - Floor: 18mm marine ply topped with 1.5mm heavy-duty anti-static vinyl mat      |
|  - Electrical: Fire-retardant concealed copper wiring, MCB distribution, LED tubes |
|  - Windows/Doors: Powder-coated aluminum sliding windows with security grills     |
+-----------------------------------------------------------------------------------+
|  SIMILAR PRODUCTS (3 Cards)                                                       |
+-----------------------------------------------------------------------------------+
|  FOOTER                                                                           |
+-----------------------------------------------------------------------------------+
```

---

### Page 4: Interactive Price Calculator (`/calculator.html`)

```text
+-----------------------------------------------------------------------------------+
| [HEADER & NAVIGATION]                                                             |
+-----------------------------------------------------------------------------------+
|  PAGE TITLE: Instant Portable Cabin Price Calculator                             |
|  Configure your cabin dimensions, finish, and fittings for instant price estimate. |
+-----------------------------------------------------------------------------------+
|  CALCULATOR INTERFACE (2-Column Split Grid)                                       |
|                                                                                   |
|  LEFT PANEL: Configuration Controls     | RIGHT PANEL: Live Calculation Summary    |
|                                         |                                         |
|  1. Select Base Category:               | +-------------------------------------+ |
|     ( ) Portable Office                 | | ESTIMATED COST                      | |
|     ( ) Security Cabin                  | | ₹1,65,000*                          | |
|     ( ) Toilet / Sanitary               | | (Excl. 18% GST & Freight)           | |
|     ( ) Storage Container               | +-------------------------------------+ |
|                                         |                                         |
|  2. Dimensions (Length × Width):        | Breakdown:                              |
|     [ 20 ft × 10 ft (200 sq.ft) ▼ ]     | - Base Shell (200 sq.ft):  ₹1,20,000    |
|                                         | - Insulation (50mm PUF):    ₹25,000     |
|  3. Wall & Insulation Type:             | - Electricals (Premium LED): ₹12,000    |
|     [ 50mm Insulated PUF Panel ▼ ]      | - Flooring (Vinyl Sheet):    ₹8,000     |
|                                         |                                         |
|  4. Flooring Option:                    | [ 📱 Proceed to WhatsApp for Official ] |
|     [ 1.5mm Heavy Duty Vinyl Mat ▼ ]    | [      Formal Quotation & Delivery    ] |
|                                         |                                         |
|  5. Optional Add-ons (Checkboxes):      | *Disclaimer: Indicative rates based on  |
|     [x] Attached Restroom (+₹22,000)    | standard specifications. Final quotation|
|     [ ] AC Bracket & Wiring (+₹3,500)   | confirmed by Cuboid Portable Cabins.    |
|     [x] Exterior Weather Shed (+₹6,000) |                                         |
+-----------------------------------------------------------------------------------+
|  FOOTER                                                                           |
+-----------------------------------------------------------------------------------+
```

---

### Page 5: About Us Page (`/about.html`)

```text
+-----------------------------------------------------------------------------------+
| [HEADER & NAVIGATION]                                                             |
+-----------------------------------------------------------------------------------+
|  HERO: Crafting Precision Prefabricated Cabins Since Inception                    |
|  Subhead: Trusted modular infrastructure partner for construction, infrastructure |
|           and commercial ventures across India.                                   |
+-----------------------------------------------------------------------------------+
|  OUR STORY & LEADERSHIP                                                           |
|  - Welcome note from Managing Director Alquam Shibli                              |
|  - Vision for sustainable, relocatable, high-durability workspaces                |
+-----------------------------------------------------------------------------------+
|  OUR 3-STEP FABRICATION PROCESS                                                   |
|  1. Precision Steel Fabrication -> 2. Insulated Enclosure -> 3. Fit-out & QA Check|
+-----------------------------------------------------------------------------------+
|  QUALITY CERTIFICATIONS & MATERIAL STANDARDS                                      |
|  - Anti-rust primer coating                                                       |
|  - Earthquake-resistant base framing                                              |
|  - High fire-rating insulation options                                            |
+-----------------------------------------------------------------------------------+
|  FOOTER                                                                           |
+-----------------------------------------------------------------------------------+
```

---

### Page 6: Contact Us Page (`/contact.html`)

```text
+-----------------------------------------------------------------------------------+
| [HEADER & NAVIGATION]                                                             |
+-----------------------------------------------------------------------------------+
|  PAGE TITLE: Get in Touch with Our Team                                           |
+-----------------------------------------------------------------------------------+
|  CONTACT INFO CARDS (3 Cards)                                                     |
|  [ 📍 Factory & Office ]       [ 📞 Direct Phone ]       [ 💬 WhatsApp Support ]  |
|  [ Industrial Area Address ]   [ +91 8884986140 ]        [ Chat in 1 Click ]      |
+-----------------------------------------------------------------------------------+
|  TWO-COLUMN CONTACT & ENQUIRY SECTION                                             |
|  LEFT: Quick Enquiry Form               | RIGHT: Map & Working Hours              |
|  - Name, Phone, Email                   | - Interactive Map Placeholder           |
|  - Cabin Requirement Dropdown           | - Working Hours: Mon-Sat 9AM - 7PM      |
|  - Location of Delivery                 | - Delivery: Pan-India Dispatch          |
|  - [ Submit Enquiry on WhatsApp ]       |                                         |
+-----------------------------------------------------------------------------------+
|  FOOTER                                                                           |
+-----------------------------------------------------------------------------------+
```
