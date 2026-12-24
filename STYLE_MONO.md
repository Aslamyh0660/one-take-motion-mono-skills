# STYLE_MONO.md · Monochrome Editorial (the visual style of this repo, binding)

This repo is the **monochrome editorial edition** of One-Take Portal Motion. Everything else (one-take portals, rhythm, stress-word sync, real things, sound, music, workflow, channel rules) is exactly as in `SKILL.md`, `TASTE.md`, `FROM_HARK.md` and the sub-skills. **Only the look of videos and thumbnails changes**, and where any other file talks about colour, this file wins.

Approved reference: `examples/mono-short/` (the 38 s Short «هوش مصنوعی بچه‌دار شد», v3b) and `examples/thumbnails/mono-agents-wedding.jpg`.

> *A single continuous camera journey through a printed world: paper white, ink black and a few greys, with ONE accent colour that only ever marks the key idea of each beat. Real photos become halftone prints, real logos stay real in black/white/accent, and every transition is something paper and ink can physically do.*

---

## 1 · The accent colour is a variable (ask first)

- The whole film uses **one** accent colour, stored in **one** config value: `template/src/style.ts → export const ACCENT = '#FF4F00'`. Every component imports it (`ACC`); never type an accent hex anywhere else.
- **At the start of every film, before the world sheet:** ask Hossein in one short Persian line which accent he wants, and offer to derive it from the video's thumbnail. If he says «از تامنیل», run `python tools/accent_from_thumb.py thumbnail.jpg` (it prints the strongest saturated "punch" colour) and use that. Write the chosen hex at the top of the world sheet.
- The thumbnail and the video of one topic share the same accent.
- Accent budget: on screen it marks **one thing per beat** (the stress word's tag, the stamp, the lock, the dot on the timeline, the highlighter on the line being explained). If two things are accent at once, one is wrong.

## 2 · Palette (fixed, except the accent)

| Role | Value |
|---|---|
| Paper | `#F4F2EE` |
| Ink | `#0E0E0E` |
| Grey 1 / 2 / 3 | `#D9D6D0` / `#A9A6A0` / `#5E5C58` |
| Accent | `ACCENT` (one per film) |

No other hues. Inversion flashes use `invert(1) hue-rotate(180deg)` so the accent stays the accent.

## 3 · Material and texture

- Paper fibre (low-frequency SVG noise, multiply, ~0.18) + live film grain on every world.
- Halftone: real photos are printed as true B&W halftone (contrast-threshold trick in `template/src/mono.tsx → <Halftone>`), as pinned prints, newspaper photos, collage cut-outs with tape.
- Editorial devices that carry meaning: newspaper front pages, classifieds, forms, stamps, technical drawings with dimension lines, typewriters, highlighters, scissors, paper cut-outs, swatch books, loupes.
- Hard offset shadows (`14px 18px 0 rgba(0,0,0,.18)`) instead of soft glows; square corners instead of rounded pills.

## 4 · Contrast between neighbouring worlds

Neighbours never look the same, but **without hue**: alternate paper ↔ ink (inversion), grey paper ↔ white paper, tiny type ↔ giant type, photo ↔ drawing, flat ↔ halftone texture, scale extremes. The world sheet's "Colour" column becomes **"Tone"** (paper / ink / grey + texture).

## 5 · Transitions (paper and ink, ≥5 kinds per minute, never the same twice in a row)

Reference implementations in `template/src/trans3.tsx`: halftone-dot dive (dive into one dot of a halftone), paper tear, press roller printing the next world, type mask (next world inside a giant word that grows to fill the frame), inversion slice, shredder strips, ink bleed, misregistration (ink plate and accent plate slide apart and re-register), page peel along a fold, page flip to its back («پشت»), pull into a pinned print. Invent new ones in the same material (fold, crumple, stamp, cut-out, carbon copy, photocopy zoom).

## 6 · Real things in this style

- **People:** real photos only, rendered B&W halftone or as collage prints. Never cartoon stand-ins.
- **Logos:** the real mark, shape never altered, shown in ink, white or the accent. (No rule about switching to original colours.)
- **Apps / UI:** the real interface researched and rebuilt, in greys and ink, with the accent on the element being talked about.
- **Scientific / technical explanations:** in-style diagrams: ink shapes, technical-drawing lines, dimension arrows, hatching; the **accent highlights exactly the part being explained** at that word.

## 7 · Focus: one thing at a time (his feedback)

Hossein's note on the first mono Short: «خیلی شلوغه… نمی‌دونم تمرکزمو کجا بذارم». So:
- One focal object per beat, centred or on a clear axis. One tag per world (the stress word), not several labels.
- **No filler**: no fake body-text bars, no decorative folio/caption text, no moving background tapes, no ornament that says nothing.
- Camera shake gentle (≈9 px), stop-motion jitter ≤ 1.2°; motion keeps things alive, never noisy.
- Self-test with the sound off: can you point to the one thing to look at in every still? If not, remove something.

## 8 · Never, ever (explicit rule from Hossein)

- **No registration marks, no crop marks, no corner crosshair circles.**
- **No thin frame lines connecting the corners / no page-border rules around the frame.**
- **No colour swatch / palette strip** showing the film's colours.
- No rounded pastel pills, no bright multi-colour worlds, no gradients-on-black, no neon.
- Everything else in `SKILL.md § 9 Anti-patterns` still applies.

## 9 · Self-test additions (add to TASTE.md's list)

8. Is there exactly one accent thing per beat, and is it the stress word?
9. Is there one obvious place to look in every frame?
10. Zero registration marks, crop marks, frame lines, swatch strips?
