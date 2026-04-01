# Design System Document: Industrial Editorial

## 1. Overview & Creative North Star
### Creative North Star: "The Blueprint Authority"
This design system moves away from the "yellow-hat" clichés of construction websites. Instead, it adopts a high-end editorial aesthetic inspired by architectural blueprints and Chicago’s structural heritage. We are not just building; we are engineering a legacy. 

The visual language is defined by **Structural Sophistication**: a blend of rigid industrial geometry and fluid, modern digital layers. We break the standard "boxed" template look through intentional asymmetry—letting elements bleed off the grid or overlap with "floating" architectural precision. This system establishes trust not through heavy borders, but through the weight of its typography and the depth of its layers.

---

## 2. Colors
Our palette reflects the steel, sky, and safety of a Chicago job site, translated into a premium digital experience.

*   **Primary (`#001a3a` / `#0a2f5a`):** The foundation. Use Deep Navy for "heavy" elements to ground the layout.
*   **Secondary (`#a53d00` / `#f85f00`):** The "Safety Orange" catalyst. Used sparingly for high-action CTAs and critical wayfinding.
*   **Surface Hierarchy:** We utilize `surface-container-lowest` to `surface-container-highest` to define importance.
    *   **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning. Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section should sit directly against a `surface` background to create a clean, modern break.
    *   **Glass & Gradient:** For floating navigation or hero overlays, use Glassmorphism. Apply a backdrop-blur (12px–20px) to `surface` tokens at 80% opacity.
    *   **Signature Textures:** Incorporate a subtle "blueprint noise" or a light concrete grain overlay (2% opacity) on `primary_container` backgrounds to provide tactile depth.

---

## 3. Typography
The interplay between the structural weight of Montserrat and the technical clarity of Inter creates an "Architectural Editorial" feel.

*   **Display & Headlines (Montserrat/Epilogue):** These are our "Structural Beams." Use `display-lg` and `headline-lg` with tight letter-spacing (-0.02em) to mimic the bold signage of Chicago’s industrial districts.
*   **Body (Inter):** Our "Technical Specifications." Inter provides a neutral, highly readable contrast to the heavy headers. Use `body-lg` for lead paragraphs to maintain an editorial pace.
*   **Labels (Inter):** All-caps labels with increased tracking (+0.05em) should be used for metadata and category tags, reinforcing the blueprint aesthetic.

---

## 4. Elevation & Depth
In this design system, depth is earned through **Tonal Layering**, not structural scaffolding.

*   **The Layering Principle:** Depth is achieved by stacking surface tokens. A `surface-container-lowest` card placed on a `surface-container-low` background creates a natural lift. This mimics the way architectural drawings are layered on a light table.
*   **Ambient Shadows:** If a floating element (like a modal or floating action button) requires a shadow, use an ultra-diffused execution. 
    *   *Spec:* `Y: 20px, Blur: 40px, Color: on-surface (8% opacity)`. This mimics natural light reflecting off a job site rather than a digital drop shadow.
*   **The "Ghost Border" Fallback:** If accessibility demands a container edge, use the `outline-variant` token at 15% opacity. Never use 100% opaque borders.
*   **Glassmorphism:** Use `surface_variant` with a 60% alpha and a background blur to create "frosted blueprints"—overlays that feel integrated into the environment rather than slapped on top.

---

## 5. Components

### Buttons: The "Riveted" Interface
*   **Primary:** Solid `secondary_container` (Orange) with `on_secondary_container` text. Radius: `sm` (0.125rem). The sharp corners feel industrial and precise.
*   **Secondary:** `surface_container_highest` with `primary` text. No border.
*   **States:** On hover, primary buttons should shift to `secondary` (darker orange) with a slight `0.25rem` upward translation to simulate tactile feedback.

### Chips: The "Tagging" System
*   Used for project categories (e.g., "Commercial," "Renovation"). Use `surface-variant` with `label-md` typography. Avoid rounded pills; use `sm` (0.125rem) corners to stay consistent with the industrial theme.

### Cards & Lists: The "Seamless" Grid
*   **Forbid Divider Lines.** Separate list items using the Spacing Scale (e.g., `8` or `2rem` gaps) or subtle background shifts between `surface-container-low` and `surface-container-lowest`.
*   **Project Cards:** Use a large `display-sm` number (e.g., 01, 02) in the corner of cards at 10% opacity to reinforce the "blueprint" feel.

### Input Fields: The "Drafting" Style
*   Inputs should be bottom-bordered only (using `outline`) or a solid `surface-container-high` block. This mimics the lines on a drafting table.
*   **Focus State:** The bottom border transforms into a 2px `secondary` (Orange) line.

---

## 6. Do's and Don'ts

### Do:
*   **Use Asymmetry:** Place high-quality photography of steel and concrete slightly off-center to break the "web template" feel.
*   **Embrace White Space:** Use the `24` (6rem) spacing token between major sections to let the brand "breathe" with professional confidence.
*   **Layer Text over Images:** Use `surface` glassmorphism plates to place typography over construction site imagery for a premium editorial look.

### Don't:
*   **Don't use 1px Borders:** Never use a solid border to separate sections; use a shift from `surface` to `surface-container-low`.
*   **Don't use Rounded Pills:** Avoid the `full` (9999px) roundedness scale for buttons. It feels too "soft" for a construction firm. Stick to `sm` or `none`.
*   **Don't Overuse Orange:** The `secondary` color is a high-vis safety tool. If everything is orange, nothing is important. Use it only for the most critical user actions.
*   **Don't use Generic Icons:** Avoid thin, wispy icons. Use bold, filled, or medium-weight geometric icons that match the "weight" of Montserrat.

### Accessibility Note:
Ensure that all `on-primary` and `on-secondary` text combinations meet a minimum 4.5:1 contrast ratio. When using `secondary` (Orange) for text, ensure it is only used on `primary` (Navy) or `surface-container-highest` to maintain legibility.