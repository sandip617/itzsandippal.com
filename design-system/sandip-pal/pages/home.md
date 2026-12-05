# Home page overrides

Rules here override `../MASTER.md` for the homepage. Decided with Sandip on 2026-12-06.

- **Corners:** 0px everywhere (MASTER style "Brutalism"), not the 8–16px in MASTER's component specs.
- **Motion:** MASTER motion dial 9 (Complex). GSAP + ScrollTrigger + Lenis: pinned hero (photo zoom, headline splits), pinned sideways projects on desktop (lg+), headings reveal word by word scrubbed to scroll, cards rise with stagger, numbers count up, thin progress bar. Only transform/opacity. Phones get simpler non-pinned versions. Under `prefers-reduced-motion` everything renders in its final state. Hover/focus transitions 150–300ms.
- **Blue:** #2563EB is the `brand` token (`bg-brand`, `text-brand`), used for the main CTA and key links. shadcn's `accent` stays a neutral hover grey (#F4F4F5).
- **Buttons:** main CTA = brand blue, white text. Secondary = transparent, 2px #18181B border. Both min 44px tall.
- **Type:** headings Archivo 700+, tight tracking; body Space Grotesk.
- **Borders:** visible 2px ink borders on blocks and cards (brutalist), hard offset shadow instead of soft blur on featured blocks.
- **Icons:** Lucide only, no emoji.
