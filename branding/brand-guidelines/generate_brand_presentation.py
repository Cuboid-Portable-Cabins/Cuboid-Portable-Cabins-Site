"""
Script to generate the comprehensive, premium PowerPoint presentation for
Cuboid Portable Cabins Brand Guidelines & Identity System.
"""

import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

def create_deck():
    prs = Presentation()
    # 16:9 widescreen
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Core Color Palette Definitions
    NAVY = RGBColor(20, 34, 59)          # #14223B (Primary Brand Navy)
    BLUE_LIGHT = RGBColor(70, 116, 159)   # #46749F (Window Glass Blue)
    BLUE_BRIGHT = RGBColor(96, 165, 250)  # #60A5FA (High-Visibility Sky Accent)
    BLUE_ACCENT = RGBColor(30, 67, 106)   # #1E436A (Deep CTA Blue)
    DARK_SLATE = RGBColor(38, 41, 44)    # #26292C (Dark Theme Body)
    DARK_SURFACE = RGBColor(29, 31, 34)  # #1D1F22 (Deep Charcoal)
    DARK_CARD = RGBColor(48, 52, 56)     # #303438 (Elevated Dark Slate Card)
    BG_SECTION = RGBColor(244, 245, 247) # #F4F5F7 (Insulated Panel Grey)
    BORDER_CLR = RGBColor(226, 232, 240) # #E2E8F0 (Light Border)
    BORDER_DARK = RGBColor(70, 116, 159) # #46749F (Dark Border)
    WHITE = RGBColor(255, 255, 255)
    MUTED_TEXT = RGBColor(100, 116, 139) # #64748B
    MUTED_LIGHT = RGBColor(148, 163, 184)# #94A3B8
    RED_ACCENT = RGBColor(220, 38, 38)   # #DC2626
    RED_BORDER = RGBColor(254, 202, 202) # #FECACA

    blank_layout = prs.slide_layouts[6]

    def add_header(slide, title_text, category="CUBOID BRAND GUIDELINES"):
        # Top banner with 90-degree sharp modular geometry
        header_rect = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(1.15))
        header_rect.fill.solid()
        header_rect.fill.fore_color.rgb = NAVY
        header_rect.line.fill.background()

        # Accent border stripe under header
        stripe = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(1.12), Inches(13.333), Inches(0.04))
        stripe.fill.solid()
        stripe.fill.fore_color.rgb = BLUE_BRIGHT
        stripe.line.fill.background()

        # Header Category & Title Text
        txBox = slide.shapes.add_textbox(Inches(0.8), Inches(0.12), Inches(11.8), Inches(0.95))
        tf = txBox.text_frame
        tf.word_wrap = True
        p1 = tf.paragraphs[0]
        p1.text = category.upper()
        p1.font.size = Pt(11)
        p1.font.bold = True
        p1.font.color.rgb = BLUE_BRIGHT
        p1.font.name = "Arial"

        p2 = tf.add_paragraph()
        p2.text = title_text
        p2.font.size = Pt(22)
        p2.font.bold = True
        p2.font.color.rgb = WHITE
        p2.font.name = "Arial"

    def add_card(slide, left, top, width, height, bg_color=WHITE, border_color=BORDER_CLR):
        # 90-degree sharp rectangular card (Zero curves - matching Cuboid chassis geometry)
        card = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
        card.fill.solid()
        card.fill.fore_color.rgb = bg_color
        card.line.color.rgb = border_color
        card.line.width = Pt(1.5)
        return card

    # =========================================================================
    # SLIDE 1: COVER
    # =========================================================================
    s1 = prs.slides.add_slide(blank_layout)
    bg1 = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    bg1.fill.solid()
    bg1.fill.fore_color.rgb = NAVY
    bg1.line.fill.background()

    # Sub-accent bottom stripe
    stripe1 = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(7.2), Inches(13.333), Inches(0.3))
    stripe1.fill.solid()
    stripe1.fill.fore_color.rgb = BLUE_BRIGHT
    stripe1.line.fill.background()

    # Small top brand badge
    tag_box = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.9), Inches(1.1), Inches(3.4), Inches(0.4))
    tag_box.fill.solid()
    tag_box.fill.fore_color.rgb = BLUE_ACCENT
    tag_box.line.color.rgb = BLUE_BRIGHT
    tag_box.line.width = Pt(1)
    tag_p = tag_box.text_frame.paragraphs[0]
    tag_p.text = "OFFICIAL BRAND IDENTITY MANUAL"
    tag_p.font.size = Pt(10.5)
    tag_p.font.bold = True
    tag_p.font.color.rgb = WHITE
    tag_p.alignment = PP_ALIGN.CENTER

    # Logo image
    if os.path.exists("branding/logos/cuboid-logo-horizontal-dark.png"):
        s1.shapes.add_picture("branding/logos/cuboid-logo-horizontal-dark.png", Inches(0.9), Inches(1.85), width=Inches(5.4))

    # Cover text (High contrast: Title in Pure White, Subtitle in Bright Sky Blue, Metadata in Pure White)
    tx1 = s1.shapes.add_textbox(Inches(0.9), Inches(3.7), Inches(11.5), Inches(3.2))
    tf1 = tx1.text_frame
    tf1.word_wrap = True
    p_title = tf1.paragraphs[0]
    p_title.text = "BRAND IDENTITY & DESIGN GUIDELINES"
    p_title.font.size = Pt(36)
    p_title.font.bold = True
    p_title.font.color.rgb = WHITE
    p_title.font.name = "Arial"

    p_sub = tf1.add_paragraph()
    p_sub.text = "Visual Standards, Logo Usage, Color Systems & Digital Implementation"
    p_sub.font.size = Pt(18)
    p_sub.font.bold = False
    p_sub.font.color.rgb = BLUE_BRIGHT
    p_sub.font.name = "Arial"

    p_meta = tf1.add_paragraph()
    p_meta.text = "\nCuboid Portable Cabins Private Limited · Corporate Brand Identity Manual\nBangalore, Karnataka, India · Version 2.4"
    p_meta.font.size = Pt(13)
    p_meta.font.color.rgb = WHITE
    p_meta.font.name = "Arial"

    # =========================================================================
    # SLIDE 2: BRAND IDENTITY & CORE MISSION
    # =========================================================================
    s2 = prs.slides.add_slide(blank_layout)
    add_header(s2, "Brand Mission & Strategic Core Pillars", "01. Brand Foundation")

    col_w = 3.65
    gap = 0.4
    cards_data = [
        ("Structural Strength", "Engineered for harsh industrial conditions, heavy rainfall, and repeated relocation across project sites using heavy ISMC channel framing.", BLUE_ACCENT),
        ("Architectural Modernity", "Moving beyond crude shipping containers to sleek, insulated, modular executive cabins with professional aesthetics and premium ergonomics.", BLUE_LIGHT),
        ("Customer-First Agility", "Fast quotation response via seamless digital inquiry, transparent estimation calculator, and rapid 7-day turnkey turnaround times.", NAVY)
    ]

    for idx, (head, desc, tint) in enumerate(cards_data):
        l = 0.8 + idx * (col_w + gap)
        add_card(s2, l, 1.6, col_w, 4.8, WHITE, tint)
        
        # Pill inside
        pill = s2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(l + 0.3), Inches(1.9), Inches(col_w - 0.6), Inches(0.45))
        pill.fill.solid()
        pill.fill.fore_color.rgb = tint
        pill.line.fill.background()
        pill.text_frame.text = head.upper()
        pill.text_frame.paragraphs[0].font.size = Pt(11)
        pill.text_frame.paragraphs[0].font.bold = True
        pill.text_frame.paragraphs[0].font.color.rgb = WHITE
        pill.text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER

        # Body text
        tb = s2.shapes.add_textbox(Inches(l + 0.3), Inches(2.6), Inches(col_w - 0.6), Inches(3.4))
        tb.text_frame.word_wrap = True
        p = tb.text_frame.paragraphs[0]
        p.text = desc
        p.font.size = Pt(14)
        p.font.color.rgb = DARK_SLATE
        p.font.name = "Arial"

    # =========================================================================
    # SLIDE 3: OFFICIAL LOGO VARIATIONS (Strict Card Centering, Zero Overflow)
    # =========================================================================
    s3 = prs.slides.add_slide(blank_layout)
    add_header(s3, "Official Logo Variations & Layout Modes", "02. Visual Identity")

    w4 = 5.6
    h4 = 2.6
    logos_grid = [
        ("Horizontal Primary (Light Background)", "branding/logos/cuboid-logo-horizontal-light.png", 0.8, 1.6, WHITE),
        ("Horizontal Reverse (Dark Background)", "branding/logos/cuboid-logo-horizontal-dark.png", 6.8, 1.6, DARK_SLATE),
        ("Stacked Primary (Light Background)", "branding/logos/cuboid-logo-stacked-light.png", 0.8, 4.5, WHITE),
        ("Stacked Reverse (Dark Background)", "branding/logos/cuboid-logo-stacked-dark.png", 6.8, 4.5, DARK_SLATE),
    ]

    for title, img_path, left, top, bg in logos_grid:
        add_card(s3, left, top, w4, h4, bg, BLUE_BRIGHT if bg == DARK_SLATE else BORDER_CLR)
        if os.path.exists(img_path):
            if "horizontal" in img_path:
                # Horizontal logo aspect ratio ~3.93 -> scale by width to 4.4" centered inside 5.6" card
                img_w = 4.4
                img_l = left + (w4 - img_w) / 2
                img_t = top + 0.45
                s3.shapes.add_picture(img_path, Inches(img_l), Inches(img_t), width=Inches(img_w))
            else:
                # Stacked logo aspect ratio ~1.50 -> scale by height to 1.4" centered inside 5.6" card
                img_h = 1.4
                img_w = 1.4 * 1.505  # ~2.1"
                img_l = left + (w4 - img_w) / 2
                img_t = top + 0.35
                s3.shapes.add_picture(img_path, Inches(img_l), Inches(img_t), height=Inches(img_h))
        
        # Caption box
        cap = s3.shapes.add_textbox(Inches(left + 0.2), Inches(top + 2.12), Inches(w4 - 0.4), Inches(0.4))
        p = cap.text_frame.paragraphs[0]
        p.text = title
        p.font.size = Pt(11)
        p.font.bold = True
        p.font.color.rgb = WHITE if bg == DARK_SLATE else NAVY

    # =========================================================================
    # SLIDE 4: LOGO ANATOMY & CLEAR SPACE
    # =========================================================================
    s4 = prs.slides.add_slide(blank_layout)
    add_header(s4, "Logo Anatomy, Clear Space & Sizing Rules", "02. Visual Identity")

    # Left Card: Rules
    add_card(s4, 0.8, 1.6, 6.0, 5.3, WHITE, BORDER_CLR)
    tb = s4.shapes.add_textbox(Inches(1.1), Inches(1.85), Inches(5.4), Inches(4.7))
    tf = tb.text_frame
    tf.word_wrap = True

    rules = [
        ("The 'C' Clear Space Rule", "Always maintain a mandatory exclusion zone around the logo equal to the exact height of the letter 'C' in CUBOID. No typography, graphics, or borders may encroach this area."),
        ("Minimum Digital Dimensions", "Horizontal Variant: Minimum width of 160px for desktop and 120px for mobile displays.\nStacked Variant: Minimum width of 100px."),
        ("Icon & Favicon Mark", "The 3D isometric cabin structure serves as the standalone favicon (32x32px) and application icon."),
        ("Aspect Ratio Integrity", "The proportions between the 3D cabin icon, the bold 'CUBOID' wordmark, and the subtitle must never be separated or modified.")
    ]

    for i, (hd, bdy) in enumerate(rules):
        p_hd = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p_hd.text = f"• {hd}"
        p_hd.font.bold = True
        p_hd.font.size = Pt(13)
        p_hd.font.color.rgb = NAVY
        p_bd = tf.add_paragraph()
        p_bd.text = bdy + "\n"
        p_bd.font.size = Pt(11)
        p_bd.font.color.rgb = DARK_SLATE

    # Right Card: Visual diagram (White card + transparent PNG for zero background box clashing)
    add_card(s4, 7.2, 1.6, 5.3, 5.3, WHITE, BORDER_CLR)
    
    # Dashed exclusion zone box
    dash_box = s4.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(7.55), Inches(2.05), Inches(4.6), Inches(1.75))
    dash_box.fill.background()
    dash_box.line.color.rgb = BLUE_BRIGHT
    dash_box.line.width = Pt(1.5)
    dash_box.line.dash_style = 2  # dashed line

    if os.path.exists("branding/logos/cuboid-logo-horizontal-light.png"):
        s4.shapes.add_picture("branding/logos/cuboid-logo-horizontal-light.png", Inches(7.8), Inches(2.3), width=Inches(4.1))
    
    tb_diag = s4.shapes.add_textbox(Inches(7.5), Inches(4.3), Inches(4.7), Inches(2.2))
    tb_diag.text_frame.word_wrap = True
    p = tb_diag.text_frame.paragraphs[0]
    p.text = "Exclusion Zone Visualization:\n[ Safe Margin: Exact Height of 'C' on all 4 boundaries ]\n\nPreserves logo legibility and high impact across digital viewports and physical signage."
    p.font.size = Pt(12)
    p.font.color.rgb = MUTED_TEXT

    # =========================================================================
    # SLIDE 5: LOGO MISUSE RULES
    # =========================================================================
    s5 = prs.slides.add_slide(blank_layout)
    add_header(s5, "Logo Misuse — Strict Negative Guidelines", "02. Visual Identity")

    misuse_rules = [
        ("DO NOT Skew or Stretch", "Never distort the vertical or horizontal proportions. Maintain strict 1:1 aspect scaling at all times.", "🚫 Prohibited"),
        ("DO NOT Alter Official Colors", "Do not apply custom gradients, rainbow tints, or neon outlines to the cabin illustration or wordmark.", "🚫 Prohibited"),
        ("DO NOT Use Low Contrast", "Never place the dark navy logo on a dark background or the white logo on a white surface.", "🚫 Prohibited"),
        ("DO NOT Add Heavy Drop Shadows", "Avoid blurry raster glows or heavy artificial drop shadows that degrade the clean vector silhouette.", "🚫 Prohibited"),
        ("DO NOT Re-typeset Subtitle", "Never replace the font or change the casing of 'Portable Cabins'. It is an integrated locked unit.", "🚫 Prohibited"),
        ("DO NOT Crop or Separate Mark", "Do not crop off parts of the cabin or float the text into custom non-standard alignments.", "🚫 Prohibited")
    ]

    for idx, (title, desc, tag) in enumerate(misuse_rules):
        r = idx // 2
        c = idx % 2
        left = 0.8 + c * 5.9
        top = 1.6 + r * 1.8
        add_card(s5, left, top, 5.6, 1.6, WHITE, RED_BORDER)
        
        tb = s5.shapes.add_textbox(Inches(left + 0.3), Inches(top + 0.15), Inches(5.0), Inches(1.3))
        tb.text_frame.word_wrap = True
        p1 = tb.text_frame.paragraphs[0]
        p1.text = f"{tag}: {title}"
        p1.font.bold = True
        p1.font.size = Pt(12)
        p1.font.color.rgb = RED_ACCENT
        
        p2 = tb.text_frame.add_paragraph()
        p2.text = "\n" + desc
        p2.font.size = Pt(11)
        p2.font.color.rgb = DARK_SLATE

    # =========================================================================
    # SLIDE 6: THE BRAND COLOR SYSTEM (Native Vector Material Matrix)
    # =========================================================================
    s6 = prs.slides.add_slide(blank_layout)
    add_header(s6, "Color System Architecture — Derived from Brand Mark", "03. Color Architecture")

    # Left: Native Vector Material Swatch Matrix (No raster JPG)
    swatch_cards = [
        ("PRIMARY BRAND NAVY", "#14223B", "RGB: 20, 34, 59", "Extracted from wordmark & structural ISMC steel chassis", NAVY, WHITE),
        ("WINDOW GLASS BLUE", "#46749F", "RGB: 70, 116, 159", "Extracted from 3D window reflections & interactive borders", BLUE_LIGHT, WHITE),
        ("DEEP MARINE CTA", "#1E436A", "RGB: 30, 67, 106", "Extracted from shadow geometry · Primary conversion triggers", BLUE_ACCENT, WHITE),
        ("INSULATED PANEL GREY", "#F4F5F7", "RGB: 244, 245, 247", "Extracted from galvanized PUF sandwich wall cladding", BG_SECTION, DARK_SLATE),
    ]

    for s_idx, (s_name, s_hex, s_rgb, s_desc, s_color, s_text_color) in enumerate(swatch_cards):
        top_pos = 1.5 + s_idx * 1.38
        add_card(s6, 0.8, top_pos, 6.2, 1.25, WHITE, BORDER_CLR)
        
        # Color preview block
        c_block = s6.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.9), Inches(top_pos + 0.1), Inches(1.3), Inches(1.05))
        c_block.fill.solid()
        c_block.fill.fore_color.rgb = s_color
        c_block.line.color.rgb = BORDER_CLR
        c_block.line.width = Pt(1)
        p_hex = c_block.text_frame.paragraphs[0]
        p_hex.text = s_hex
        p_hex.font.size = Pt(10)
        p_hex.font.bold = True
        p_hex.font.color.rgb = s_text_color
        p_hex.alignment = PP_ALIGN.CENTER
        
        # Text details
        tb_sw = s6.shapes.add_textbox(Inches(2.35), Inches(top_pos + 0.1), Inches(4.5), Inches(1.05))
        tf_sw = tb_sw.text_frame
        tf_sw.word_wrap = True
        p_title = tf_sw.paragraphs[0]
        p_title.text = s_name
        p_title.font.bold = True
        p_title.font.size = Pt(11.5)
        p_title.font.color.rgb = NAVY
        
        p_info = tf_sw.add_paragraph()
        p_info.text = f"{s_rgb} • {s_desc}"
        p_info.font.size = Pt(9.5)
        p_info.font.color.rgb = DARK_SLATE

    # Right: Narrative explanation
    add_card(s6, 7.3, 1.5, 5.2, 5.5, WHITE, BORDER_CLR)
    tb6 = s6.shapes.add_textbox(Inches(7.5), Inches(1.7), Inches(4.8), Inches(5.1))
    tf6 = tb6.text_frame
    tf6.word_wrap = True

    sections = [
        ("Material Mapping Rationale", "The color palette is strictly extracted from the physical materials of the Cuboid Portable Cabin mark. Vibrant generic accents (like loud orange or green) are replaced with architectural steel tones and glass blues."),
        ("1. Brand Navy (#14223B)", "Derived from the dark navy 'CUBOID' text. Represents structural integrity, industrial authority, and foundational stability."),
        ("2. Window Glass Blue (#46749F)", "Derived from the cabin window reflections. Serves as secondary button highlights, badge borders, and interactive hovers."),
        ("3. Deep Marine CTA (#1E436A)", "High-contrast action trigger for primary conversions ('Get Quote', 'Calculate Price', WhatsApp)."),
        ("4. Architectural Panel Grey (#F4F5F7)", "Derived from light grey cabin cladding. Delivers gentle section pacing without eye strain.")
    ]

    for i, (hd, txt) in enumerate(sections):
        p1 = tf6.paragraphs[0] if i == 0 else tf6.add_paragraph()
        p1.text = hd
        p1.font.bold = True
        p1.font.size = Pt(12)
        p1.font.color.rgb = NAVY
        p2 = tf6.add_paragraph()
        p2.text = txt + "\n"
        p2.font.size = Pt(10.5)
        p2.font.color.rgb = DARK_SLATE

    # =========================================================================
    # SLIDE 7: LIGHT THEME PALETTE SPECIFICATION
    # =========================================================================
    s7 = prs.slides.add_slide(blank_layout)
    add_header(s7, "Light Theme Specification — Primary Web & Print UI", "03. Color Architecture")

    light_colors = [
        ("Brand Navy", "#14223B", "RGB: 20, 34, 59", "Headings, Primary Buttons, Navbar", NAVY, WHITE),
        ("Window Glass Blue", "#46749F", "RGB: 70, 116, 159", "Secondary Highlights, Badges, Tabs", BLUE_LIGHT, WHITE),
        ("Deep Marine Blue", "#1E436A", "RGB: 30, 67, 106", "Primary CTA, Quote Actions, WhatsApp", BLUE_ACCENT, WHITE),
        ("Pure Canvas White", "#FFFFFF", "RGB: 255, 255, 255", "Page Background, Elevated Cards", WHITE, DARK_SLATE),
        ("Cabin Panel Grey", "#F4F5F7", "RGB: 244, 245, 247", "Alternate Section BG, Table Headers", BG_SECTION, DARK_SLATE),
        ("Light Slate Border", "#E2E8F0", "RGB: 226, 232, 240", "Dividers, Outlines, Card Borders", BORDER_CLR, DARK_SLATE),
        ("Dark Slate Text", "#26292C", "RGB: 38, 41, 44", "Standard Body Copy, Descriptions", DARK_SLATE, WHITE),
        ("Neutral Muted", "#64748B", "RGB: 100, 116, 139", "Captions, Disclaimers, Specs Subtext", MUTED_TEXT, WHITE)
    ]

    for idx, (name, hex_code, rgb, usage, swatch_color, txt_color) in enumerate(light_colors):
        r = idx // 4
        c = idx % 4
        left = 0.8 + c * 2.95
        top = 1.6 + r * 2.7
        card = add_card(s7, left, top, 2.75, 2.4, WHITE, BORDER_CLR)
        
        # Color Swatch Block
        sw = s7.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left + 0.15), Inches(top + 0.15), Inches(2.45), Inches(0.9))
        sw.fill.solid()
        sw.fill.fore_color.rgb = swatch_color
        sw.line.color.rgb = BORDER_CLR
        sw.line.width = Pt(1)
        sw.text_frame.text = hex_code
        sw.text_frame.paragraphs[0].font.bold = True
        sw.text_frame.paragraphs[0].font.size = Pt(13)
        sw.text_frame.paragraphs[0].font.color.rgb = txt_color
        sw.text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER

        # Details
        tb = s7.shapes.add_textbox(Inches(left + 0.15), Inches(top + 1.1), Inches(2.45), Inches(1.2))
        tb.text_frame.word_wrap = True
        p1 = tb.text_frame.paragraphs[0]
        p1.text = name
        p1.font.bold = True
        p1.font.size = Pt(11)
        p1.font.color.rgb = NAVY
        p2 = tb.text_frame.add_paragraph()
        p2.text = f"{rgb}\nUsage: {usage}"
        p2.font.size = Pt(9.5)
        p2.font.color.rgb = DARK_SLATE

    # =========================================================================
    # SLIDE 8: DARK THEME PALETTE SPECIFICATION (Full Dark Immersion)
    # =========================================================================
    s8 = prs.slides.add_slide(blank_layout)
    
    # Full dark background for slide 8
    bg_slide8 = s8.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    bg_slide8.fill.solid()
    bg_slide8.fill.fore_color.rgb = DARK_SLATE
    bg_slide8.line.fill.background()

    add_header(s8, "Dark Theme Specification — Premium Industrial Mode", "03. Color Architecture")

    dark_colors = [
        ("Dark Canvas", "#26292C", "RGB: 38, 41, 44", "Page Canvas Background", DARK_SLATE, WHITE),
        ("Deep Charcoal", "#1D1F22", "RGB: 29, 31, 34", "Surface, Navbars, Header Blocks", DARK_SURFACE, WHITE),
        ("Slate Card", "#303438", "RGB: 48, 52, 56", "Elevated Cards, Product Grids", DARK_CARD, WHITE),
        ("Soft Glass Blue", "#46749F", "RGB: 70, 116, 159", "Primary Highlights, Accent Borders", BLUE_LIGHT, WHITE),
        ("Pure High White", "#FFFFFF", "RGB: 255, 255, 255", "Headings, Inverted High-Contrast CTAs", WHITE, DARK_SLATE),
        ("Off-White Slate", "#F4F5F7", "RGB: 244, 245, 247", "Readable Body Text, Specs", BG_SECTION, DARK_SLATE),
        ("Cool Grey Muted", "#9CA3AF", "RGB: 156, 163, 175", "Disclaimers, Subtitles, Meta", MUTED_LIGHT, DARK_SLATE),
        ("Deep Marine CTA", "#1E436A", "RGB: 30, 67, 106", "Primary Focused Action Triggers", BLUE_ACCENT, WHITE)
    ]

    for idx, (name, hex_code, rgb, usage, swatch_color, txt_color) in enumerate(dark_colors):
        r = idx // 4
        c = idx % 4
        left = 0.8 + c * 2.95
        top = 1.6 + r * 2.7
        card = add_card(s8, left, top, 2.75, 2.4, DARK_CARD, BORDER_DARK)
        
        sw = s8.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left + 0.15), Inches(top + 0.15), Inches(2.45), Inches(0.9))
        sw.fill.solid()
        sw.fill.fore_color.rgb = swatch_color
        sw.line.color.rgb = BORDER_DARK
        sw.line.width = Pt(1)
        sw.text_frame.text = hex_code
        sw.text_frame.paragraphs[0].font.bold = True
        sw.text_frame.paragraphs[0].font.size = Pt(13)
        sw.text_frame.paragraphs[0].font.color.rgb = txt_color
        sw.text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER

        tb = s8.shapes.add_textbox(Inches(left + 0.15), Inches(top + 1.1), Inches(2.45), Inches(1.2))
        tb.text_frame.word_wrap = True
        p1 = tb.text_frame.paragraphs[0]
        p1.text = name
        p1.font.bold = True
        p1.font.size = Pt(11)
        p1.font.color.rgb = WHITE
        p2 = tb.text_frame.add_paragraph()
        p2.text = f"{rgb}\nRole: {usage}"
        p2.font.size = Pt(9.5)
        p2.font.color.rgb = RGBColor(203, 213, 225)

    # =========================================================================
    # SLIDE 9: TYPOGRAPHY SYSTEM
    # =========================================================================
    s9 = prs.slides.add_slide(blank_layout)
    add_header(s9, "Typography Hierarchy & Design Tokens", "04. Typography")

    # Left: Typography Selection
    add_card(s9, 0.8, 1.6, 5.6, 5.3, WHITE, BORDER_CLR)
    tb_font = s9.shapes.add_textbox(Inches(1.1), Inches(1.85), Inches(5.0), Inches(4.8))
    tf_font = tb_font.text_frame
    tf_font.word_wrap = True

    fonts_info = [
        ("Primary Display: Outfit / Cabinet Grotesk", "Used for all Page H1 titles, section H2 headings, and hero value statements. The geometric clean angles perfectly complement the sharp modular edges of portable cabins."),
        ("Body & Specifications: Inter", "Used for product specifications, technical tables, calculator inputs, and general body paragraphs. High legibility at small sizes with dense information."),
        ("Numeric Lining: Tabular Figures", "All currency and dimension calculations use tabular numbers (`font-variant-numeric: tabular-nums`) to ensure strict vertical column alignment.")
    ]

    for i, (hd, txt) in enumerate(fonts_info):
        p_hd = tf_font.paragraphs[0] if i == 0 else tf_font.add_paragraph()
        p_hd.text = f"• {hd}"
        p_hd.font.bold = True
        p_hd.font.size = Pt(13)
        p_hd.font.color.rgb = NAVY
        p_bd = tf_font.add_paragraph()
        p_bd.text = txt + "\n"
        p_bd.font.size = Pt(11)
        p_bd.font.color.rgb = DARK_SLATE

    # Right: Typographic Scale
    add_card(s9, 6.8, 1.6, 5.7, 5.3, BG_SECTION, BORDER_CLR)
    tb_scale = s9.shapes.add_textbox(Inches(7.1), Inches(1.85), Inches(5.1), Inches(4.8))
    tf2 = tb_scale.text_frame
    tf2.word_wrap = True

    p_scale_h = tf2.paragraphs[0]
    p_scale_h.text = "TYPOGRAPHIC SCALE SYSTEM"
    p_scale_h.font.bold = True
    p_scale_h.font.size = Pt(14)
    p_scale_h.font.color.rgb = NAVY

    scale_lines = [
        ("Display H1 (42px – 48px)", "Bold 800 | Hero Banners & Landing Statements"),
        ("Section H2 (32px – 36px)", "Bold 700 | 'Catalogue of 36 Products', 'Price Calculator'"),
        ("Card Title H3 (20px – 24px)", "Semi-Bold 600 | Individual Product Card Titles"),
        ("Subhead H4 (16px – 18px)", "Semi-Bold 600 | Specification Category Titles"),
        ("Body Large (16px – 18px)", "Regular 400 | Hero Subtitles & Intro Paragraphs"),
        ("Body Standard (14px – 15px)", "Regular 400 | Specifications, Product Descriptions"),
        ("Caption / Small (12px – 13px)", "Medium 500 | Calculator Disclaimers, Dimension Badges")
    ]

    for lvl, use in scale_lines:
        p1 = tf2.add_paragraph()
        p1.text = f"{lvl}: {use}"
        p1.font.size = Pt(11)
        p1.font.color.rgb = DARK_SLATE

    # =========================================================================
    # SLIDE 10: UI COMPONENTS & INTERACTION DESIGN
    # =========================================================================
    s10 = prs.slides.add_slide(blank_layout)
    add_header(s10, "Component Architecture & Interactive UI System", "05. UI Components")

    ui_cards = [
        ("Action Buttons & CTAs", "Primary solid buttons in Brand Navy #14223B with crisp white text.\nSecondary buttons in Accent Blue #1E436A or outline border #E2E8F0.\nDirect conversion triggers with prefilled enquiry parameters.", "🔘 Action Tokens"),
        ("90° Modular Geometry", "Sharp precision angles matching the ISMC steel cabin chassis:\n• Badges & Pills: 0px (Zero rounded corners)\n• Buttons & Inputs: 0px\n• Cards & Modals: 0px\n• Reinforces structural architectural identity across all digital touchpoints.", "📐 90° Geometry"),
        ("Architectural Elevation", "Subtle multi-layered shadow tokens providing realistic tactile depth:\n• Small: 0 1px 3px rgba(20, 34, 59, 0.08)\n• Medium: 0 4px 12px rgba(20, 34, 59, 0.08)\n• Elevated: 0 10px 24px rgba(20, 34, 59, 0.12)", "✨ Elevation System"),
        ("Technical Spec Cards", "Zebra-striped structured panels using #F4F5F7.\nModular breakdown of chassis specs, PUF insulation density, electrical distribution, and certified load tolerances.", "📊 Spec Architecture")
    ]

    for idx, (head, desc, tag) in enumerate(ui_cards):
        r = idx // 2
        c = idx % 2
        left = 0.8 + c * 5.9
        top = 1.6 + r * 2.7
        add_card(s10, left, top, 5.6, 2.4, WHITE, BORDER_CLR)
        
        tb = s10.shapes.add_textbox(Inches(left + 0.3), Inches(top + 0.2), Inches(5.0), Inches(2.0))
        tb.text_frame.word_wrap = True
        p1 = tb.text_frame.paragraphs[0]
        p1.text = f"{tag} — {head}"
        p1.font.bold = True
        p1.font.size = Pt(13)
        p1.font.color.rgb = NAVY
        
        p2 = tb.text_frame.add_paragraph()
        p2.text = "\n" + desc
        p2.font.size = Pt(11.5)
        p2.font.color.rgb = DARK_SLATE

    # =========================================================================
    # SLIDE 11: PHOTOGRAPHY & 3D RENDERING STANDARDS
    # =========================================================================
    s11 = prs.slides.add_slide(blank_layout)
    add_header(s11, "Photography & 3D Visual Rendering Standards", "06. Visual Assets")

    add_card(s11, 0.8, 1.6, 11.7, 5.3, WHITE, BORDER_CLR)
    tb_photo = s11.shapes.add_textbox(Inches(1.1), Inches(1.85), Inches(11.1), Inches(4.8))
    tf_photo = tb_photo.text_frame
    tf_photo.word_wrap = True

    photo_rules = [
        ("1. Standard Isometric & 3/4 Exterior Elevation", "All 36 cabin models should showcase the 3/4 axonometric perspective. This displays length, width, and entrance doors simultaneously, allowing prospective buyers to quickly judge cabin scale."),
        ("2. Architectural Color Integrity", "Avoid artificial filters or heavy Instagram color grading. Sheet metal GI coating, off-white finishes, and window tints must reflect true factory paint finishes."),
        ("3. Interior Fit-out Photography", "Document interior highlights: anti-static vinyl matting, concealed copper wiring boards, LED tube lights, and aluminum sliding windows."),
        ("4. Dimension Overlays on Listings", "Overlay clean dimension tags (e.g. '20ft × 10ft × 8.5ft') directly onto catalog cards to facilitate rapid client comparison.")
    ]

    for hd, txt in photo_rules:
        p1 = tf_photo.add_paragraph()
        p1.text = f"• {hd}"
        p1.font.bold = True
        p1.font.size = Pt(13)
        p1.font.color.rgb = NAVY
        p2 = tf_photo.add_paragraph()
        p2.text = txt + "\n"
        p2.font.size = Pt(11)
        p2.font.color.rgb = DARK_SLATE

    # =========================================================================
    # SLIDE 12: BRAND IMPLEMENTATION & GOVERNANCE CHECKLIST
    # =========================================================================
    s12 = prs.slides.add_slide(blank_layout)
    add_header(s12, "Brand Implementation Guidelines & Governance Checklist", "07. Brand Governance")

    governance_cards = [
        ("Digital & Web Ecosystem", "Strict application of Primary Brand Navy #14223B and 90° modular geometry across website, catalog portals, and interactive engines.\nOnly transparent PNG assets permitted on dark/tinted backdrops.", "🌐 Digital Standards"),
        ("Physical & Site Signage", "Cabin exterior metal specification plates, factory yard hoardings, and transport trailer livery must maintain the 'C' exclusion zone.\nHigh-contrast white or navy typography required on all physical media.", "🏗️ Physical & Signage"),
        ("Print Collateral & Blueprints", "Product technical datasheets, CAD dimensional drawings, quotation templates, and formal executive stationery.\nTypography hierarchy: Outfit for display titles, Inter for body and technical figures.", "📄 Print & Documentation"),
        ("Brand Asset Management", "Master vector files (.AI, .SVG, .EPS) and high-resolution photography archive.\nCo-branding, custom client livery, and partner marketing must receive formal brand sign-off.", "🛡️ Asset Governance")
    ]

    for idx, (title, desc, tag) in enumerate(governance_cards):
        r = idx // 2
        c = idx % 2
        left = 0.8 + c * 5.9
        top = 1.6 + r * 2.7
        add_card(s12, left, top, 5.6, 2.4, WHITE, BORDER_CLR)
        
        tb = s12.shapes.add_textbox(Inches(left + 0.3), Inches(top + 0.2), Inches(5.0), Inches(2.0))
        tb.text_frame.word_wrap = True
        p1 = tb.text_frame.paragraphs[0]
        p1.text = f"{tag} — {title}"
        p1.font.bold = True
        p1.font.size = Pt(13)
        p1.font.color.rgb = NAVY
        
        p2 = tb.text_frame.add_paragraph()
        p2.text = "\n" + desc
        p2.font.size = Pt(11)
        p2.font.color.rgb = DARK_SLATE

    # Save presentation to both repository and downloads destination
    output_path = "branding/brand-guidelines/Cuboid_Portable_Cabins_Brand_Guidelines.pptx"
    prs.save(output_path)
    print(f"PowerPoint Presentation successfully generated at: {output_path}")

    # Also update the user's downloaded copy directly so they immediately see the fix!
    downloads_path = r"C:\Users\dives\Downloads\Cuboid_Portable_Cabins_Brand_Guidelines (3).pptx"
    try:
        prs.save(downloads_path)
        print(f"Directly updated downloaded PPT at: {downloads_path}")
    except Exception as e:
        print(f"Could not save to downloads (file might be open in PowerPoint): {e}")

if __name__ == "__main__":
    create_deck()
