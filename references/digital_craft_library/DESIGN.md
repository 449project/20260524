---
name: Digital Craft Library
colors:
  surface: '#fbf9f4'
  surface-dim: '#dcdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#f0eee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c19'
  on-surface-variant: '#3f4942'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f3f1ec'
  outline: '#6e7a71'
  outline-variant: '#bec9bf'
  surface-tint: '#006c44'
  primary: '#005a38'
  on-primary: '#ffffff'
  primary-container: '#00754a'
  on-primary-container: '#99f8c2'
  inverse-primary: '#7cd9a5'
  secondary: '#146b4a'
  on-secondary: '#ffffff'
  secondary-container: '#a0f1c5'
  on-secondary-container: '#1b704e'
  tertiary: '#38534b'
  on-tertiary: '#ffffff'
  tertiary-container: '#4f6b63'
  on-tertiary-container: '#ccebe0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#97f6c0'
  primary-fixed-dim: '#7cd9a5'
  on-primary-fixed: '#002112'
  on-primary-fixed-variant: '#005232'
  secondary-fixed: '#a2f3c8'
  secondary-fixed-dim: '#87d7ad'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005235'
  tertiary-fixed: '#cbe9df'
  tertiary-fixed-dim: '#afcdc3'
  on-tertiary-fixed: '#04201a'
  on-tertiary-fixed-variant: '#314c44'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2dd'
  ceramic: '#edebe9'
  uplift: '#2b5148'
  gold-ceremony: '#cba258'
  gold-wash: '#faf6ee'
  text-primary: rgba(0,0,0,0.87)
  text-secondary: rgba(0,0,0,0.58)
  white: '#ffffff'
typography:
  display-lg:
    fontFamily: notoSerif
    fontSize: 50px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-h1:
    fontFamily: notoSerif
    fontSize: 36px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-h2:
    fontFamily: notoSerif
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: manrope
    fontSize: 19px
    fontWeight: '400'
    lineHeight: '1.75'
  body-md:
    fontFamily: manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.5'
    letterSpacing: -0.01em
  label-sm:
    fontFamily: manrope
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1.5'
  headline-lg-mobile:
    fontFamily: notoSerif
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  space-1: 4px
  space-2: 8px
  space-3: 16px
  space-4: 24px
  space-6: 40px
  space-9: 64px
  gutter-mobile: 16px
  gutter-tablet: 24px
  gutter-desktop: 40px
---

## Brand & Style

This design system establishes a "Digital Craft" aesthetic for a premium Korean traditional instrument library. It blends the structural discipline of modern retail (Starbucks-inspired) with the organic elegance of Korean heritage (*Gugak*). 

The brand personality is **sophisticated, hospitable, and artisanal**. It avoids the clinical coldness of typical software stores by using a "warm-neutral" canvas that evokes tactile materials like traditional Korean paper (*Hanji*) and ceramic. 

The design style is **Corporate / Modern** with **Minimalist** sensibilities, utilizing solid color-blocking, expansive whitespace, and meticulous typographic hierarchy to signal high-fidelity quality.

## Colors

The palette is anchored by three tiers of green that define the site's structure and interaction:
- **Green Accent (#00754A)**: Reserved exclusively for primary CTAs and interactive highlights.
- **Starbucks Green (#006241)**: Used for brand headers and high-level status signals.
- **House Green (#1E3932)**: A deep, grounding color used for feature bands and footer backgrounds.

The **Neutral Warm (#f2f0eb)** canvas acts as the primary page background, providing a softer, more premium feel than pure white. **Ceramic (#edebe9)** is used for subtle section shifts. **Gold Ceremony (#cba258)** is used sparingly to denote premium instrument tiers or "Master Series" collections, mimicking the "Rewards" status in the reference system.

## Typography

The system uses a dual-font approach to balance modern utility with traditional heritage:
- **Editorial/Heritage Headings (Noto Serif)**: Used for storytelling, product names, and "Craft" sections. It evokes the elegance of traditional Korean music notation and history.
- **UI/Functional Text (Manrope)**: A clean, confident sans-serif used for navigation, pricing, and technical specifications. 

Apply a universal tracking of `-0.01em` to all Manrope styles to maintain a compact, "premium retail" look. Large Noto Serif display headings should use tighter tracking (`-0.02em`) for a more curated, editorial feel.

## Layout & Spacing

The layout follows a **Fixed Grid** model on desktop (max-width 1280px) and a **Fluid Grid** on mobile. 

A strict 4px/8px rhythm ensures consistency. Use `space-6` (40px) for standard horizontal padding on desktop and `space-3` (16px) on mobile. Feature bands—wide horizontal strips of House Green or Neutral Warm—should use `space-9` (64px) for vertical padding to create a sense of luxurious breathing room.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and **Ambient Shadows**. 

1.  **Level 0 (Canvas):** Neutral Warm (#f2f0eb) background.
2.  **Level 1 (Cards/Inputs):** White (#ffffff) surfaces with a "whisper-soft" shadow: `0 1px 1px rgba(0,0,0,0.12)`.
3.  **Level 2 (Floating CTA):** The "Listen" or "Cart" button uses a deeper ambient stack: `0 4px 6px rgba(0,0,0,0.1)` combined with a subtle `0 8px 12px rgba(0,0,0,0.08)`.

Avoid high-contrast borders. Depth should feel natural and light, as if components are resting gently on a textured paper surface.

## Shapes

The system uses a "Soft-Rounded" language:
- **Full-Pill (50px):** All buttons and price tags. This is a signature brand element.
- **Card Radius (12px):** Product tiles, audio player containers, and modals.
- **Utility Radius (4px):** Form fields and dropdown selectors.

The contrast between the organic pill-shaped buttons and the structured 12px cards creates a modern, accessible interface.

## Components

### Buttons
Primary buttons must be 50px tall, pill-shaped, using **Green Accent (#00754A)** with white text. They feature a `scale(0.95)` transformation on the `active` (pressed) state to provide tactile feedback. Secondary buttons use a 1.5px outline of Starbucks Green.

### Floating CTA (The "Frap" Adaption)
A persistent circular button (60px diameter) stays in the bottom right corner. On the library page, this is the **"Listen"** button (triggering a mini-player); on the checkout flow, it is the **"Cart"** button. It uses a White background with a Green Accent icon.

### Cards
Instrument cards use a White background with 12px corner radius and the Level 1 shadow. Images should be high-fidelity instrument photography with a soft `0.3s` fade-in on load.

### Input Fields
Standardized with a 4px radius and 1px border (#edebe9). Use floating labels that shrink to "Micro" (13px) size when the field is active, using Starbucks Green for the active border and label.

### Chips & Tags
Price tags and category markers (e.g., "Percussion", "Strings") are pill-shaped with a background of **Green Light (#d4e9e2)** at 33% opacity or a solid Neutral Warm.