---
name: thumbnail
description: Design the YouTube thumbnail for a Hossein Trexu video in the "Monochrome Editorial" style: paper/ink board with halftone and grain, a newspaper-style Persian headline whose punch word sits on a solid block of the film's ACCENT colour, real logos in ink/white, one hero object or halftone photo. Same accent as the video. Use whenever a video needs a thumbnail or thumbnail options.
---

# Thumbnail Skill · Monochrome Editorial

Read `../../CHANNEL.md` and `../../STYLE_MONO.md` first. Titles and thumbnails are the channel's main lever (Browse traffic, CTR), so this step deserves real care.

The example in `examples/thumbnails/` (`mono-agents-wedding.jpg`, source `ThumbMono.tsx`) exists **only to remove ambiguity about the style**. Never copy its idea or layout; every video gets its own invention.

---

## 1 · Style DNA (the only fixed thing)

> *A printed front page: paper white and ink black (plus greys), halftone and paper grain; one hero — a real halftone photo, a paper cut-out object, or a real logo — on an ink or paper panel; on the other side a bold Persian headline in Vazirmatn Black, with the punch word in white on a solid square block of the film's ACCENT colour.*

Signature traits:
- **Monochrome + one accent.** Paper `#F4F2EE`, ink `#0E0E0E`, greys `#D9D6D0 #A9A6A0 #5E5C58`, and the film's `ACCENT` (from `template/src/style.ts`, the same hex as the video). The accent appears on the punch-word block and at most one small detail (a ring, a stamp, a dot).
- **Editorial devices that mean something**: a newspaper masthead line, a rubber stamp, a classified box, a dossier, a halftone print — only when they tell this story.
- **Real things only.** Real logos (shape untouched) in ink or white; real people as B&W halftone photos.
- **One number, if the story has one**, Inter Black, Latin digits, on a grey block.
- **The title is the punchline, not the topic.**
- **Never:** registration marks, crop marks, corner crosshair circles, frame lines around the image, colour swatch strips, bright multi-colour boards, rounded pastel pills, gradients, neon.

---

## 2 · Canvas & layout

- Build at **1280×720** (or 1920×1080 and downscale with Lanczos), export JPG < 2 MB (~150–250 KB at quality 90+).
- **One side (~45 %): the hero panel** — ink block with a halftone fade, or a paper panel with a halftone photo. One hero, maybe one small prop.
- **Other side (~55 %): the headline**, right-aligned (RTL), big.
- Keep the **bottom-right corner (~280×120 px at 1280 width) empty**: YouTube's duration badge sits there.
- Safe margin: 40–60 px from every edge for anything important.
- Test at **320 px wide** (phone feed): the headline reads, the hero is recognisable, the accent block pops.

---

## 3 · Background and texture

- Paper or ink panels, paper-fibre noise (multiply ~0.2) and film grain (multiply ~0.13) on top.
- Halftone dots (grey on ink) as a fading texture behind the hero, never everywhere.
- No dot grid on a coloured board, no gradients.

---

## 4 · Hero and props

- **Hero**: the single image that is the story — a halftone photo of the real person, a paper cut-out object, the real logo big in white on ink. 350–520 px tall at 1280 width.
- **Props**: max two (a stamp, a ring, a lock), one of them may carry the accent.
- Hard offset shadows (`14px 18px 0 rgba(0,0,0,.2)`), square corners.
- If it feels busy, remove something: one place to look.

---

## 5 · Real logos (mandatory)

Same rule as the motion graphics (`/SKILL.md`):
1. **Simple Icons**: `curl -A 'Mozilla/5.0' https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/<slug>.svg` (verified: `openai`, `google`, `googlegemini`, `claude`, `anthropic`, `deepseek`, `qwen`, `toyota`, `sony`).
2. The brand's own press kit, then Wikimedia Commons SVG, then `lobehub/lobe-icons` for AI labs.
- Save to `public/logos/<slug>.svg`, log name + URL + date in `public/logos/SOURCES.md`, open the file to verify it is the right, current logo.
- Colour monochrome SVGs with a CSS mask, in ink, white or ACC (this edition is monochrome):
  ```tsx
  <div style={{width: s*0.64, height: s*0.64, background: INK,
    WebkitMaskImage: `url(${staticFile('logos/deepseek.svg')})`, WebkitMaskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}} />
  ```
- Never redraw, stretch or fake a logo. If no trustworthy logo exists, use a name sticker instead.

---

## 6 · Title

- **Font: Vazirmatn Black 900**.
- **Line 1**: 130–150 px (at 1280), ink, the setup (2–4 words).
- **Line 2**: 120–140 px, white on a **solid square ACCENT block** (padding `0 28px`, no radius, no tilt or ≤ 2°).
- Line 2 is the punchline: 1–3 words, often ending in `!` or `؟`.
- Total ≤ ~6 words. Latin names inside the title only when they are the point (e.g. ChatGPT).
- **Title ≠ thumbnail text**: the YouTube title is the clear question; the thumbnail is the punchline. Never repeat it word for word.
- RTL: set `direction: rtl` on Persian; numbers and Latin in their own `ltr` box.

---

## 7 · Workflow

1. Read the script and the YouTube title. Write the punchline (line 2) first, then the setup (line 1).
2. List the real things in the story (companies, products, one number). Fetch their logos.
3. Invent the hero sticker: the single object that makes someone curious. Write one sentence on why it makes them click.
4. Use the film's ACCENT (asked from Hossein or `tools/accent_from_thumb.py` on an earlier draft). Thumbnail and video share it.
5. Build in Remotion (one `Composition`, 1 frame, 1280×720 — see `examples/thumbnails/ThumbMono.tsx`) or any vector tool; render, downscale with Lanczos to 1280×720.
6. Run the checklist; make **2 variants** (different hero or different line 2) for a CTR test.

---

## 8 · Quality checklist

- [ ] Paper/ink + greys + ONE accent (the film's ACCENT); halftone and grain.
- [ ] One clear hero, ≤ 2 props, hard offset shadows, square corners.
- [ ] No registration/crop marks, corner crosshairs, frame lines, swatch strips.
- [ ] Every brand is its **real logo**, sourced and logged.
- [ ] Vazirmatn 900; line 1 ink; line 2 white on a square ACCENT block.
- [ ] Title reads at 320 px; nothing overlaps the title.
- [ ] Bottom-right corner free for the duration badge.
- [ ] Thumbnail text differs from the YouTube title.
- [ ] No channel logo (no T), no borders/frames around the whole image, no small text, no clutter.
- [ ] Ideas are new for this video (not copied from `examples/thumbnails/`).

---

## 9 · Common mistakes

- Too many editorial ornaments (marks, captions, rules) → clutter; keep only what tells the story.
- Accent on several things → it stops meaning anything; one block, one detail max.
- Logo chip without real logo / a look-alike icon.
- Two numbers competing; keep one.
- Halftone photo too light or too dark: adjust the `tone` of `<Halftone>` until the face reads.

---

## 10 · Hand-off

- JPG + source → `upload-publishing`.
- The alternate variant → `analytics-review` for the CTR test after the first 48 hours.
