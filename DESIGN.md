---
name: Cinematic Neon Noir
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c2c6d8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8c90a1'
  outline-variant: '#424655'
  surface-tint: '#b0c6ff'
  primary: '#b0c6ff'
  on-primary: '#002d6f'
  primary-container: '#568dff'
  on-primary-container: '#002661'
  inverse-primary: '#0058cb'
  secondary: '#dfb7ff'
  on-secondary: '#4b007e'
  secondary-container: '#9d05ff'
  on-secondary-container: '#f7e6ff'
  tertiary: '#ffb59e'
  on-tertiary: '#5e1700'
  tertiary-container: '#ff571a'
  on-tertiary-container: '#521300'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#b0c6ff'
  on-primary-fixed: '#001945'
  on-primary-fixed-variant: '#00429c'
  secondary-fixed: '#f1daff'
  secondary-fixed-dim: '#dfb7ff'
  on-secondary-fixed: '#2d004f'
  on-secondary-fixed-variant: '#6b00b0'
  tertiary-fixed: '#ffdbd0'
  tertiary-fixed-dim: '#ffb59e'
  on-tertiary-fixed: '#3a0b00'
  on-tertiary-fixed-variant: '#852400'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-xl:
    fontFamily: Syne
    fontSize: 80px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: Syne
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Syne
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Syne
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 80px
  stack-lg: 120px
  stack-md: 64px
---

## Brand & Style
This design system is engineered for a high-end creative portfolio, targeting premium brands and production houses. The brand personality is authoritative, cutting-edge, and cinematic. It evokes the feeling of a professional color-grading suite or a high-tech editing bay.

The visual style is a fusion of **Glassmorphism** and **Futuristic Minimalism**. It utilizes deep, layered blacks to create an infinite sense of space, allowing vibrant neon accents to pull the user's focus toward key interactions. The emotional response should be one of awe and technical confidence—positioning the creator not just as a designer, but as a digital architect.

## Colors
The palette is rooted in a "Pure Black" environment to maximize the dynamic range of the display. 
- **Primary (Electric Blue):** Used for primary actions, progress bars, and active states. It represents precision and technology.
- **Secondary (Neon Purple):** Used for creative accents, hover states, and branding elements.
- **Tertiary (Vibrant Orange):** Used sparingly for urgent calls to action or "Live" indicators, providing a high-energy contrast.
- **Neutral:** A range of deep charcoals is used to create structural hierarchy without breaking the dark immersion.

## Typography
Typography is a primary design driver in this system. 
- **Headlines:** Using Syne for its avant-garde, wide geometric proportions. High weight and tight tracking create a "poster" aesthetic.
- **Body:** Using Geist for its technical, ultra-clean Swiss influence. It ensures readability against dark backgrounds.
- **Labels/Data:** Using JetBrains Mono for a "terminal" or "metadata" feel, emphasizing the technical nature of video editing and digital production.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy with generous vertical "stack" spacing to allow work samples to breathe. 
- **Desktop:** 12-column grid with wide 80px side margins to create a cinematic widescreen feel.
- **Mobile:** 4-column grid with 20px margins.
- **Rhythm:** Elements should follow a strict 4px/8px incremental scale. Use "stack-lg" (120px) between major portfolio sections to enforce a premium, editorial pace.

## Elevation & Depth
Depth is achieved through **Glassmorphism** rather than traditional shadows.
- **Backdrop Blur:** Use a consistent 16px to 24px blur on all floating containers.
- **Surface Opacity:** Backgrounds of containers should be a semi-transparent `rgba(26, 26, 26, 0.6)`.
- **Inner Borders:** Apply a 1px "Specular Edge" to the top and left of glass elements using a low-opacity white `rgba(255, 255, 255, 0.1)` to simulate light catching the edge of a glass pane.
- **Z-Index Hierarchy:** Project cards sit on the lowest tier; navigation and modals sit on the highest tier with increased blur density.

## Shapes
The shape language is **Soft (Level 1)**. While the brand is futuristic, slight rounding prevents the UI from feeling too aggressive or "standard" brutalist. 
- **Standard Radius:** 4px for small elements (inputs, tags).
- **Large Radius:** 12px for project cards and glass containers.
- **Geometric Accents:** Utilize 45-degree clipped corners for decorative "technical" elements or scan-line overlays.

## Components
- **Primary Buttons:** High-gloss finish using the `electric-flow` gradient. Text should be white with a subtle `0 0 15px` outer glow in the primary color on hover.
- **Glass Cards:** No solid background. Use `backdrop-filter: blur(20px)` and a subtle `1px` border. Hovering on a card should increase the border opacity to 0.4.
- **Portfolio Lists:** Typography-heavy. On hover, reveal a low-opacity video thumbnail following the cursor.
- **Input Fields:** Bottom-border only, using `neutral_color_hex`. On focus, the border transitions to a `primary_color_hex` to `secondary_color_hex` gradient.
- **Custom Cursor:** A small circular ring that expands and changes color when hovering over interactive elements or video playbacks.
- **Progress Indicators:** Thin, 2px "neon" lines that run across the very top of the viewport or container.