# TheFMSMKT Brand Kit

## Brand Overview

**Brand Name:** TheFMSMKT (pronounced "The Famous Market")  
**Domain:** thefmsmkt.com  
**Tagline:** "F&B Creator Hub"  
**Industry:** Food & Beverage Affiliate Marketing Platform

---

## Logo

### Primary Logo

- Icon + Wordmark combination
- Gradient icon with "TheFMSMKT" text

### Logo Variations

1. **Full Logo** - Icon + Wordmark (horizontal)
2. **Stacked Logo** - Icon above wordmark (vertical)
3. **Icon Only** - For small spaces, favicons
4. **Wordmark Only** - Text-only version

### Clear Space

Minimum clear space = height of icon "T"

### Minimum Size

- Full Logo: 120px width
- Icon Only: 24px × 24px

---

## Color Palette

### Primary Colors

```css
/* Brand Orange - Primary Action */
--brand-primary: #f97316;      /* orange-500 */
--brand-primary-light: #fb923c; /* orange-400 */
--brand-primary-dark: #ea580c;  /* orange-600 */
--brand-primary-glow: rgba(249, 115, 22, 0.3);

/* Brand Gradient */
--brand-gradient: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
```

### Secondary Colors

```css
/* Purple - Premium/Pro Features */
--accent-purple: #a855f7;       /* purple-500 */
--accent-purple-light: #c084fc; /* purple-400 */
--accent-purple-glow: rgba(168, 85, 247, 0.3);

/* Blue - Content/Info */
--accent-blue: #3b82f6;         /* blue-500 */
--accent-blue-light: #60a5fa;   /* blue-400 */

/* Green - Success/Growth */
--accent-green: #22c55e;        /* green-500 */
--accent-green-light: #4ade80;  /* green-400 */
```

### Background Colors

```css
/* Dark Mode (Default) */
--bg-primary: #09090b;          /* zinc-950 */
--bg-secondary: #18181b;        /* zinc-900 */
--bg-tertiary: #27272a;         /* zinc-800 */
--bg-elevated: rgba(255, 255, 255, 0.05);

/* Glass Effect */
--glass-bg: rgba(24, 24, 27, 0.8);
--glass-border: rgba(255, 255, 255, 0.1);
```

### Text Colors

```css
--text-primary: #fafafa;        /* zinc-50 */
--text-secondary: rgba(255, 255, 255, 0.7);
--text-tertiary: rgba(255, 255, 255, 0.5);
--text-muted: rgba(255, 255, 255, 0.3);
```

---

## Typography

### Font Family

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Type Scale

| Name       | Size   | Weight | Use Case                    |
|------------|--------|--------|-----------------------------|
| Display    | 48px   | 700    | Hero headlines              |
| H1         | 36px   | 700    | Page titles                 |
| H2         | 30px   | 600    | Section headers             |
| H3         | 24px   | 600    | Card titles                 |
| H4         | 20px   | 600    | Subsection titles           |
| Body       | 16px   | 400    | Default text                |
| Small      | 14px   | 400    | Secondary text, labels      |
| Caption    | 12px   | 400    | Meta info, timestamps       |
| Micro      | 10px   | 500    | Badges, tags                |

### Letter Spacing

- Headlines: -0.02em (tight)
- Body: 0 (normal)
- Caps/Labels: 0.05em (wide)

---

## Spacing System

Based on 4px grid:

| Token | Value | Use Case             |
|-------|-------|----------------------|
| xs    | 4px   | Tight spacing        |
| sm    | 8px   | Icon gaps            |
| md    | 16px  | Default padding      |
| lg    | 24px  | Section padding      |
| xl    | 32px  | Card padding         |
| 2xl   | 48px  | Section margins      |
| 3xl   | 64px  | Page sections        |

---

## Border Radius

```css
--radius-sm: 6px;    /* Buttons, inputs */
--radius-md: 8px;    /* Small cards */
--radius-lg: 12px;   /* Cards, modals */
--radius-xl: 16px;   /* Large cards */
--radius-2xl: 24px;  /* Feature cards */
--radius-full: 9999px; /* Pills, avatars */
```

---

## Shadows

```css
/* Elevation System */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.5);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.5);

/* Glow Effects */
--glow-orange: 0 0 30px rgba(249, 115, 22, 0.3);
--glow-purple: 0 0 30px rgba(168, 85, 247, 0.3);
--glow-blue: 0 0 30px rgba(59, 130, 246, 0.3);
```

---

## Components

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: linear-gradient(135deg, #f97316, #ea580c);
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 500;
}

/* Glass Button */
.btn-glass {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

/* Shimmer Button */
.btn-shimmer {
  background: linear-gradient(135deg, #f97316, #ea580c);
  position: relative;
  overflow: hidden;
  /* Animated shimmer overlay */
}
```

### Cards

```css
.glass-card {
  background: rgba(24, 24, 27, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
}
```

---

## Iconography

### Icon Style

- Stroke-based (outline)
- 1.5px stroke weight
- Rounded corners
- Consistent 24x24 grid

### Icon Library

Using Lucide React icons for consistency

---

## Motion

### Timing Functions

```css
--ease-out: cubic-bezier(0.22, 1, 0.36, 1);
--ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);
```

### Durations

| Speed    | Duration | Use Case             |
|----------|----------|----------------------|
| Fast     | 150ms    | Hover states         |
| Normal   | 300ms    | Transitions          |
| Slow     | 500ms    | Page transitions     |
| Entrance | 600ms    | First load           |

### Animation Patterns

- Fade in + slide up for content
- Scale + fade for modals
- Stagger children for lists
- Spring physics for interactive elements

---

## Voice & Tone

### Brand Voice

- **Professional** but approachable
- **Empowering** - helping creators succeed
- **Data-driven** - insights that matter
- **Malaysian-friendly** - local F&B focus

### Writing Style

- Clear and concise
- Action-oriented CTAs
- Use numbers and stats
- Celebrate wins 🔥

---

## Usage Guidelines

### Do's ✅

- Use primary orange for main CTAs
- Maintain sufficient contrast ratios
- Apply consistent spacing
- Use glass effects on dark backgrounds

### Don'ts ❌

- Don't stretch or distort the logo
- Don't use brand colors on light backgrounds
- Don't mix different icon styles
- Don't use shadows on transparent elements

---

## File Assets

```
/brand
├── BRANDKIT.md          # This document
├── logos/
│   ├── logo-full.svg
│   ├── logo-icon.svg
│   ├── logo-wordmark.svg
│   └── favicon.ico
├── colors/
│   └── palette.json
└── fonts/
    └── Inter (Google Fonts)
```

---

## Quick Reference

| Element        | Value                          |
|----------------|--------------------------------|
| Primary Color  | #f97316                        |
| Dark BG        | #09090b                        |
| Font           | Inter                          |
| Border Radius  | 12px (default)                 |
| Animation      | 300ms ease-out                 |
| Domain         | thefmsmkt.com                  |

---

*Last Updated: February 2026*
