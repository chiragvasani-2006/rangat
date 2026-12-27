# Design and motion

## Layout
Left-aligned headings, max width 1200px, 8px spacing scale, mobile first (360px up).

## Hero (the one memorable thing)
Left: tagline + name input + occasion colour swatches.
Right: phone preview. Typing a name updates it; choosing a swatch spreads that colour from the tap point
across the hero (clip-path circle, 700ms).
Mobile: text, swatches, then phone.

## Cards
Package cards: Silver plain, Gold lifted with occasion colour, Premium ink background with gold line.

## Motion
- Easing cubic-bezier(.22,1,.36,1); hover 200ms, reveal 600ms.
- Page transition: short colour wipe (app/template.tsx).
- Demo card: phone screen scrolls on hover.
- Gift box opening and surprise reveal on celebration sites.
- Reveal on scroll only for demos and story timeline, not every section.

## Cursor
Colour dot + soft ring following with a spring, takes the occasion colour, grows on links,
says "Open" on demo cards. Only when (pointer: fine). Keep text cursor in inputs.
Never on touch devices or with reduced motion.

## Quality
Respect prefers-reduced-motion, visible focus, contrast AA (use Ink text on Kesari),
animate only transform/opacity/clip-path, next/image everywhere, lazy load video.
