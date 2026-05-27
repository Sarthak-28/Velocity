# Design System Document: The High-End Trading Interface

## 1. Overview & Creative North Star
**Creative North Star: "The Kinetic Observatory"**
This design system moves beyond the "static table" aesthetic of traditional fintech. It is built to feel like a high-performance instrument—precise, deep, and reactive. We achieve a premium editorial feel by rejecting the "boxed-in" layout of standard dashboards. Instead, we use **Intentional Asymmetry** and **Tonal Depth** to guide the eye. By utilizing a sophisticated dark-mode palette and varying the density of information, we create a "layered glass" effect where data feels like it is floating within a physical space.

## 2. Colors & Surface Philosophy
The palette is rooted in the depth of `surface` (#0b1326), using cool-toned neutrals to provide a stable foundation for high-vibrancy "Signal Colors."

### The "No-Line" Rule
**Borders are a failure of hierarchy.** To maintain a high-end feel, designers are prohibited from using 1px solid borders to section off major areas of the UI. Separation must be achieved through:
*   **Background Shifts:** Use `surface_container_low` (#131b2e) for the main canvas and `surface_container_high` (#222a3d) for active widgets.
*   **Tonal Transitions:** Define boundaries by placing a `surface_container_lowest` (#060e20) sidebar against a `surface` background.

### Surface Hierarchy & Nesting
Treat the dashboard as a series of nested physical layers. 
*   **Base Layer:** `surface` (The void).
*   **Section Layer:** `surface_container` (The structural zones).
*   **Component Layer:** `surface_container_highest` (The interactive cards).
This nesting creates a natural "lift" that feels expensive and intentional rather than flat and templated.

### The "Glass & Gradient" Rule
For "Buy" signals, do not just use flat green. Use a subtle linear gradient from `primary` (#4edea3) to `on_primary_container` (#009365) to give the signal a "glow" that feels liquid. For floating overlays, use **Glassmorphism**: 80% opacity of `surface_variant` with a 20px backdrop-blur.

## 3. Typography
We utilize a dual-font strategy to balance editorial authority with data precision.

*   **Display & Headlines (Manrope):** Chosen for its geometric modernism. Use `display-lg` for portfolio totals to create a "Hero" moment for the user's wealth. Headlines should use tight tracking (-0.02em) to feel "locked-in."
*   **Body & Labels (Inter):** The workhorse for financial data. Use `body-md` for ticker symbols and `label-sm` for secondary metadata. Inter’s tall x-height ensures that numbers remain legible even at high-density scales.
*   **Identity through Scale:** High contrast between `headline-lg` (Title of the Market) and `label-md` (Timestamp) creates a clear path for the eye, preventing "data fatigue."

## 4. Elevation & Depth
In this design system, elevation is a product of light and shadow, not lines.

*   **The Layering Principle:** Depth is achieved by "stacking" the `surface-container` tokens. An active trading card should be `surface_container_highest` (#2d3449) sitting atop a `surface_container_low` (#131b2e) dashboard track.
*   **Ambient Shadows:** For floating modals, use a shadow with a 40px blur, 0% spread, and an opacity of 6% using the `on_surface` color. This creates a soft, atmospheric glow rather than a harsh black drop-shadow.
*   **The "Ghost Border" Fallback:** If a container needs an edge (e.g., in high-density charts), use the `outline_variant` (#45464d) at 15% opacity. This "Ghost Border" provides a hint of containment without breaking the "No-Line" rule.

## 5. Components

### Cards & Containers
*   **Rule:** Forbid divider lines. 
*   **Implementation:** Separate the "Order Book" from "Trade History" using `1.75rem` (Spacing 8) of vertical whitespace or a subtle shift from `surface_container_low` to `surface_container`.

### Buttons (The High-Action Triggers)
*   **Primary (Buy):** `primary` (#4edea3) background with `on_primary` (#003824) text. Use a `0.375rem` (md) corner radius.
*   **Secondary (Sell):** `secondary` (#ffb3ad) background with `on_secondary` (#68000a) text.
*   **States:** Hover states should not just darken; they should increase the `surface_tint` intensity to make the button appear as if it is "charging" with light.

### Chips (Timeframes & Filters)
*   **Unselected:** `surface_container_highest` background with `on_surface_variant` text.
*   **Selected:** `tertiary` (#7bd0ff) background with `on_tertiary` (#00354a) text.
*   **Interaction:** Use a `9999px` (full) radius for a "pill" look that contrasts against the sharper `0.25rem` (DEFAULT) radius of the main cards.

### Input Fields
*   **Base:** No bottom line. Use a filled `surface_container_highest` container.
*   **Focus:** Instead of a thick border, use a 2px `surface_tint` (#4edea3) "inner-glow" shadow.

### Specialized Component: The "Signal Glow" Indicator
For 'Buy' and 'Sell' signals in the ticker feed, use a small `0.3rem` (1.5) dot with a soft outer glow (using the `primary` or `secondary` token) to indicate a live, pulsating market opportunity.

## 6. Do's and Don'ts

### Do:
*   **Do** use the Spacing Scale religiously. Consistent gaps of `0.9rem` (4) and `1.75rem` (8) are what make the layout feel professional.
*   **Do** use `on_surface_variant` (#c6c6cd) for secondary data. Everything shouldn't be bright white.
*   **Do** allow charts to bleed to the edges of their containers to maximize the feeling of "immersion."

### Don't:
*   **Don't** use pure black (#000000). It kills the depth. Stick to the `surface` tokens.
*   **Don't** use 100% opaque borders. They create "visual noise" that distracts a trader during high-volatility moments.
*   **Don't** use standard shadows. If a shadow looks "gray," it is wrong. It should look like a darkening of the navy/charcoal background.