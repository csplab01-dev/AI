---
name: Review Intelligence System
colors:
  surface: '#f9f9ff'
  surface-dim: '#d8d9e3'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3fd'
  surface-container: '#ecedf7'
  surface-container-high: '#e6e7f2'
  surface-container-highest: '#e1e2ec'
  on-surface: '#191b23'
  on-surface-variant: '#424754'
  inverse-surface: '#2e3038'
  inverse-on-surface: '#eff0fa'
  outline: '#727785'
  outline-variant: '#c2c6d6'
  surface-tint: '#005ac2'
  primary: '#0058be'
  on-primary: '#ffffff'
  primary-container: '#2170e4'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#495e8a'
  on-secondary: '#ffffff'
  secondary-container: '#b6ccff'
  on-secondary-container: '#405682'
  tertiary: '#924700'
  on-tertiary: '#ffffff'
  tertiary-container: '#b75b00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#b1c6f9'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#304671'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb786'
  on-tertiary-fixed: '#311400'
  on-tertiary-fixed-variant: '#723600'
  background: '#f9f9ff'
  on-background: '#191b23'
  surface-variant: '#e1e2ec'
typography:
  display:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  h1:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  h2:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-label:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  container-max: 1200px
  chat-max: 800px
---

## Brand & Style

This design system is built to evoke a sense of objective clarity and data-driven confidence. The personality is **Professional, Analytical, and Unbiased**, functioning as a high-end tool for consumers who value precision and time-efficiency. 

The aesthetic follows a **Modern Corporate** style with a focus on high-quality typography and structured information density. It prioritizes legibility and functional hierarchy over decorative elements, using subtle depth and clear containment to organize complex sentiment analysis data. The user experience should feel like interacting with a knowledgeable concierge: calm, responsive, and authoritative.

## Colors

The palette is rooted in a "Clean Light" philosophy, using a high-brightness base to maintain a feeling of openness. 

- **Core Action:** `blue-500` is reserved for primary actions and user-originated content, distinguishing the human voice from the AI.
- **Surface Strategy:** We utilize a two-tier background approach. The main application canvas is `gray-50`, while interactive elements and content containers use pure `white` to pop against the base.
- **AI Identity:** The AI’s presence is defined by `gray-100` backgrounds with high-contrast black text, creating a neutral, non-intrusive "analyst" aesthetic.
- **Sentiment Indicators:** Strictly mapped to semantic colors—Green for positive features, Gray for neutral mentions, and Red for critical flaws—ensuring the user can scan product summaries at a glance.

## Typography

This design system utilizes **Inter** for its neutral, highly legible characteristics. The hierarchy is designed to handle varying lengths of AI-generated text without losing structure.

- **Display & Headlines:** Use tight letter-spacing and semi-bold weights to ground the interface.
- **Body Text:** Optimized for long-form reading in chat bubbles, with a generous 1.5x line height for maximum readability.
- **Labels:** Small caps are used for metadata (e.g., "VERIFIED PURCHASE" or "SENTIMENT SCORE") to provide distinction without increasing font size.
- **Responsiveness:** On mobile devices, `display` type scales down to 28px, while body sizes remain constant to ensure accessibility.

## Layout & Spacing

The system employs a **Fixed Content Grid** within a fluid viewport. The chat interface is centered with a maximum width of 800px to maintain comfortable line lengths for analysis reports.

- **Rhythm:** A 4px baseline grid governs all spacing.
- **Chat Flow:** Messages are separated by 16px (md) gaps. Related data cards within an AI response use 8px (sm) spacing to show grouping.
- **Padding:** Containers and cards use 24px (lg) internal padding on desktop, reducing to 16px (md) on mobile to maximize horizontal space for data tables and sentiment bars.

## Elevation & Depth

We avoid heavy shadows in favor of a **Layered Surface** approach. 

- **Level 0 (Base):** `gray-50` background.
- **Level 1 (Cards/Bubbles):** Pure white surfaces with a 1px border of `gray-100`. A very soft, diffused shadow (Y: 2px, Blur: 4px, Opacity: 4% Black) is applied to differentiate cards from the background.
- **Level 2 (Overlays/Popovers):** Standard Shadcn-style elevation with a slightly more pronounced shadow (Y: 10px, Blur: 15px, Opacity: 10% Black) to indicate temporary focus.
- **Interaction:** Buttons utilize a subtle 1px inner light border on the top edge to give a slight tactile feel without becoming skeuomorphic.

## Shapes

The shape language is defined by **Rounded-XL** corners, creating a friendly yet structured appearance that feels modern and approachable.

- **Primary Containers:** 1.5rem (24px) for main chat cards and analysis dashboards.
- **Chat Bubbles:** 1rem (16px) for the outer corners, with the corner adjacent to the sender's side reduced to 4px to indicate directionality.
- **Inputs & Buttons:** 0.75rem (12px) to maintain a cohesive look with the larger card structures.
- **Icons:** Enclosed in circular or rounded-md frames when used as status indicators.

## Components

### Buttons
- **Primary:** `blue-500` background, white text. No gradient. High-contrast hover state (`blue-600`).
- **Secondary:** `white` background, `gray-100` border, `gray-900` text.
- **Icons:** Use `lucide-react` with 2px stroke width for a clean, professional look.

### Chat Bubbles
- **User:** Primary Blue background, white text. Aligned right.
- **AI:** Gray-100 background, Black text. Aligned left. Markdown support is required for bolding and bulleted lists within the bubble.

### Analysis Cards
- White surface, `rounded-xl`, subtle shadow.
- Used for "Product Specs," "Review Summaries," and "Price History."
- Headers within cards use `label-caps` for section titles.

### Sentiment Chips
- Small, pill-shaped indicators.
- **Positive:** Light green tint background with dark green text and a "thumbs up" icon.
- **Negative:** Light red tint background with dark red text and a "warning" icon.

### Input Field
- Fixed at the bottom of the viewport. 
- A large, `rounded-xl` white text area with a `gray-100` border.
- The "Send" button is nested inside the input container for a compact, modern feel.