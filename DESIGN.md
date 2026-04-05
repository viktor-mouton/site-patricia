# Design System Document: Celestial Arbor

## 1. Overview & Creative North Star

**Creative North Star: "The Cosmic Sanctuary"**
This design system is a digital translation of the intersection between the terrestrial and the infinite. It is designed for Patricia Luce Lamia to evoke a sense of grounded wisdom (the forest) paired with boundless potential (the stars). 

To move beyond the "template" aesthetic, this system rejects the rigid, boxy constraints of standard web design. Instead, it embraces **intentional asymmetry**, **depth through luminosity**, and **editorial-grade typography**. We treat the screen not as a flat surface, but as a deep, layered environment where elements float like stardust over a lush canopy. High-contrast typography scales create an authoritative yet ethereal voice, ensuring Patricia is perceived as both a professional practitioner and a spiritual guide.

---

## 2. Colors

The palette is rooted in the "Blue Hour"—that moment of dusk where the deep forest meets the first appearing stars.

*   **Primary (`#b7c8de`):** A soft, celestial blue used for key interactive moments and subtle illumination.
*   **Secondary (`#a9d293`):** A verdant, mossy green representing the grounding energy of nature and growth.
*   **Tertiary (`#e9c349`):** Starlight Gold. Use this sparingly for "divine" accents, CTAs, or critical highlights.
*   **Surface Hierarchy:** We utilize the `surface-container` tokens to build depth. 
    *   `surface` (`#10141a`) is our "Space" foundation.
    *   `surface-container-low` through `highest` act as "Nebula Layers."

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to define sections. Boundaries must be felt, not seen. Use background color shifts (e.g., a `surface-container-low` section transitioning into a `surface` section) to create structure. This mimics the soft edges of a nebula or a forest clearing.

### The Glass & Gradient Rule
To achieve a premium, custom feel:
*   **Floating Elements:** Use `surface-container` tokens with a 60-80% opacity and a `backdrop-blur` (12px-20px).
*   **Signature Gradients:** For Hero backgrounds or primary buttons, blend `primary` to `primary-container`. This creates a "glow" effect rather than a flat color block.

---

## 3. Typography

The typography strategy pairs the intellectual rigor of a life guide with the poetic nature of a spiritualist.

*   **Display & Headlines (Noto Serif):** This serif is our "Ancient Wisdom." It should be used with generous letter-spacing (tracking) in lowercase for a modern feel, or standard for a more authoritative, editorial look. 
    *   *Scale Tip:* Use `display-lg` (3.5rem) for short, evocative phrases to create a high-end magazine aesthetic.
*   **Body & Titles (Manrope):** This sans-serif is our "Modern Clarity." It is highly legible and trustworthy.
    *   *Scale Tip:* Use `body-lg` (1rem) for long-form insights to ensure the practitioner’s message is easily digestible.

---

## 4. Elevation & Depth

We move away from Material shadows toward **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by "stacking." Place a `surface-container-highest` card on top of a `surface-container-low` background. The slight shift in luminosity creates a soft, natural lift.
*   **Ambient Shadows:** If an element must "float" (like a booking modal), use an extra-diffused shadow.
    *   *Spec:* Blur: 40px, Spread: 0, Opacity: 6% of `on-surface`. This mimics ambient moonlight rather than a harsh synthetic light source.
*   **The Ghost Border:** If a container requires definition for accessibility, use the `outline-variant` token at **15% opacity**. It should be a mere whisper of a line.
*   **Cosmic Textures:** Integrate subtle, low-opacity textures (nebula dust or leaf vein patterns) into `surface-container` backgrounds to provide "soul."

---

## 5. Components

### Buttons
*   **Primary:** A gradient from `primary` to `primary-container`. Text color: `on-primary`. Roundedness: `full` (pill-shaped) to reflect organic, rounded nature.
*   **Secondary:** Ghost style. No background, `outline-variant` (20% opacity) border, text in `primary`.

### Cards & Lists
*   **Forbid Dividers:** Never use a line to separate list items. Use vertical padding (spacing scale) or a subtle shift to `surface-container-lowest` on hover.
*   **Asymmetric Cards:** Experiment with slightly different `roundedness` values (e.g., `xl` on top-left and bottom-right, `md` on others) to break the "standard box" feel.

### Input Fields
*   **Style:** Minimalist. No bottom line or box. Use a `surface-container-high` background with `roundedness-md`.
*   **Focus State:** A soft outer glow (bloom) using the `primary` color at 30% opacity.

### Signature Component: "The Starlight Portal"
A specific image-container treatment where portraits of Patricia or forest imagery are masked in organic, soft-edged shapes (circles or custom blobs) with a `tertiary` (gold) "stardust" glow emanating from behind the image.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use whitespace as a functional element. Allow "breathing room" to simulate the vastness of space.
*   **Do** overlap elements. Let a headline sit 20px over the edge of an image to create an editorial, high-end feel.
*   **Do** use `secondary_fixed_dim` for natural, mossy accents in iconography to keep the "Forest" theme present.

### Don't:
*   **Don't** use pure black `#000000`. Always use `background` (`#10141a`) to keep the "Midnight" tone.
*   **Don't** use high-contrast, 100% opaque borders. It kills the "Mystical" atmosphere.
*   **Don't** use standard "Drop Shadows" (e.g., 0px 2px 4px). They feel like 2010-era software; we are aiming for 2025-era digital experiences.
*   **Don't** crowd the UI. If it feels busy, remove a background container and rely on the typography hierarchy to do the heavy lifting.