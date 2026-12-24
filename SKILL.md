---
name: one-take-portal-motion-mono
description: Direct and build a "one-take" launch-film motion graphic over a narration track. The camera never cuts: every scene is entered through a detail of the previous one (a ball, a dial, a dot, a tile, a letter), and that detail becomes the next world. Monochrome editorial look: paper white, ink black, greys and ONE variable accent colour (see STYLE_MONO.md). Use it for Hossein's Persian YouTube voice-overs whenever he wants a bold, creative, rule-breaking motion graphic. Built with Remotion + React; shapes carry the story, text only labels it.
---

# One-Take Portal Motion · Monochrome Editorial edition

> **Visual style = `STYLE_MONO.md` (binding).** Wherever this file speaks of colour worlds, bright backgrounds or a colour script, read it as STYLE_MONO.md says: paper / ink / greys + one accent (`ACCENT` in `template/src/style.ts`), asked from Hossein or derived from the thumbnail at the start of every film. Everything else in this file is unchanged.

> **The camera never cuts. Every world is born inside a detail of the last one.**

This is a *style DNA*, not a template. It defines the look and feel; the ideas are yours. Each film should feel invented for its narration. If two videos made with this skill look the same, you used it wrong.

`examples/OneTake.tsx` is one past film, kept only as a technical example of the code. Do not reuse its ideas.

---

> **Before anything else, read `STYLE_MONO.md` and watch `examples/mono-short/`, then read `FROM_HARK.md` (a letter from the agent who made the approved films: how it works, step by step, including sound and music), `BEHIND_THE_SCENES.md` (the tools and code), then `TASTE.md` (how the owner judges a film) and `examples/llm-film/WORLD_SHEET.md` (a complete approved film, world by world), and watch `examples/llm-film/llm-film.mp4`.** The rules below are necessary but not sufficient: films that only follow the rules come out dry and get rejected.

## A · The style DNA (this is the only fixed thing)

Before you design anything, you should be able to describe this style in one breath:

> *A single continuous camera journey through printed paper-and-ink worlds (paper white, ink black, greys, one accent); each world is a tactile diorama, halfway between stylised and real (real UI, real photos, real logos inside designed worlds), that physically acts out one sentence of the narration at a fast, TikTok-like rhythm; transitions are dives into details; real brand logos appear as objects in the world; text is tiny; sound is crisp and physical.*

Signature traits:
- **Tactile materiality**: soft shadows, rounded corners, chunky shapes, real materials, mixed with real components (UI, photos, logos). Things feel touchable.
- **Monochrome editorial worlds**: paper or ink fills the screen, greys for depth, halftone and grain for texture, and ONE accent colour (the film's `ACCENT`) only on the key idea of each beat.
- **Physical metaphors**: every idea in the narration is acted out by objects, invented for that idea.
- **Scale play**: tiny → huge, huge → tiny. The camera loves extreme zooms.
- **Precision timing**: events hit the word, not near it.
- **Wit**: at least one visual joke or surprise per film.

Visual references: the six clips in `references/` (see its README) set the level: watch them first to absorb their gene, then invent at that level. 


## B · Creativity is open, and the bar is high

Every idea (worlds, objects, portals, metaphors, transitions, number reveals, jokes) is invented fresh for each narration. The banks in sections G and H are **sparks to raise your ambition**, not a menu: remix them, push them further, or beat them.

**The bar:** the energy and inventiveness of the six clips in `references/` and of the reference film `examples/OneTake.tsx` (particle numbers, dives into a detail that becomes a new world, a world playing inside a tile, a prompt bar that bursts into the answer). A film that is plainer than those is a failed film. "Simple but clean" is not acceptable here.

**Minimum quality bar: `examples/llm-film/` and `examples/OneTake.tsx` (with `docs/preview.jpg`).** Study them world by world before you start. Your film must be at least that rich (worlds that live inside each other, numbers built from particles, dives through details, constant change) but made of **different** ideas and moves. Same ambition, new inventions: never its shots, never its transitions in the same order, never its number treatments.

---

## C · Never repeat a move

Variety of motion is part of the DNA. Inside one film:
- **No transition type twice in a row, and no single type more than twice in the film.** Use at least five different kinds of hand-off in a 60 s piece, all of your own invention.
- **Vary every axis of motion between neighbouring worlds:** direction (in / out / left / right / up / down / roll), speed (snap vs. glide), easing (spring overshoot, linear drift, expo snap, bounce), scale (micro → macro, macro → micro), dimension (flat 2D, iso 3D, perspective 3D), material (paper, glass, metal, particles, liquid).
- **Entrances vary too:** pop, drop with gravity, draw-on stroke, grow from a point, slide with blur, assemble from particles, unfold, roll in, be thrown in. Never enter three groups in a row the same way.
- **Keep a variety ledger** while building: one line per world listing its transition-in, entrance style, camera move and material. Read it before each new world and pick something not yet used.
- Across films: never reuse the previous film's signature invention.

---

## D · Originality protocol (take the gene, not the shot)

**Order of work**
1. **Absorb the gene first.** Watch every clip in `references/` and the reference film before ideating. Study *why* they feel exciting: speed, density, surprise, the way numbers are built, how a transition hides inside an object, how every second something changes. That energy is the target.
2. **Then invent from the narration.** For each sentence ask: what is the real thing being talked about, and what spectacular, surprising way can it appear, move and transform?
3. **Three ideas per sequence, keep the most spectacular that is still instantly clear.** Simple, safe ideas are rejected; far-fetched ideas that change the subject are rejected too (section E).

**Originality test (every world and transition)**
- It must not be a specific shot from the references with new labels. Same *level* of craft: yes. Same *shot*: no.
- Each world contains at least one thing that makes a viewer go "whoa": a new transformation, a clever reveal, an unexpected camera move, a number built in a way they have not seen.
- If two worlds could swap places unnoticed, at least one is generic: rebuild it.

**Before rendering, write one line per world:** *"Wow moment: …"*. A world without a real wow moment is rebuilt.

---

## E · Creativity never changes what things are (fidelity)

Invent freely in **how** things are shown; never change **what** they are.

- **Real things keep their identity.** A company, product, AI model, country, person or object from the narration stays recognisably itself: same name, real logo, real colours, real role in the story. Do not turn it into another thing (a logo into a creature, a company into a different kind of business, a country into a person) unless the narrator himself makes that comparison.
- **One step from literal (relevance gate).** Start from the literal subject of the sentence (the actual app, screen, object, company or number), then add **one** creative twist in how it moves, transforms or is staged. Never jump to a far-fetched metaphor or a different setting. A viewer with the sound off must say within one second "this is about X" where X is what the narrator says. If not, the idea is too far: pull it back toward the literal thing.
- **Show the thing the narrator is talking about, in its real form.** If the subject is a screen, an app, a UI, a test or a document, show *that* (its real interface, semi-real, clearly that thing), not the real-world objects its words mention. Example of the bug to avoid: the narration says "CAPTCHA makes us pick the traffic lights" → show the CAPTCHA grid with traffic-light tiles being picked, **not** a street intersection with real traffic lights. Creativity goes into how the real thing moves and transforms around its meaning, never into replacing it.
- **Logos are never altered**: no morphing, melting, splitting, recolouring into other colours, animating their inner shapes, or using them as a portal hole. They may move, scale, sit on objects and be carried as whole marks.
- **Facts stay facts.** Numbers, dates, who did what to whom, cause and effect, and the direction of every relationship (A bought B, not B bought A; up, not down) are shown exactly as the narration says. A metaphor may not add, remove, exaggerate or reverse a fact.
- **The meaning of each sentence is preserved.** The visual must make the viewer understand the *same* thing the narrator says, not a funnier or more dramatic version of it. If a metaphor could make a viewer believe something untrue, drop it.
- **Tone matches the subject.** Serious or sensitive topics (safety, harm, loss, money lost by people) are not turned into jokes.
- **Metaphor check (one line per world):** *"Shows: … Real thing stays: …"*. If the second half cannot be written honestly, rebuild the world.

---

## F · Rhythm: fast, dense, alive

- Short-form energy (TikTok / Reels launch-film pace): a visible **event every 0.5–1.5 s** (something enters, transforms, counts, snaps, flips). Never 3 s of a static composition.
- Layer three speeds: the main action, a secondary reaction (things that respond to it), and constant micro-motion (drift, shimmer, parallax, grain).
- Use timing contrast: snap (4–6 frames) → hold (a beat) → glide. Speed ramps on camera moves.
- Hit the voice: stress words land on frames; pauses become holds; lists become rhythmic beats (one item per beat).

---

## G · Numbers: a different spectacle every time

Every number in the narration is a hero moment, and **no two numbers in a film are revealed the same way**. Sparks (invent beyond them):
- assembled from thousands of tiny dots/particles that fly in and settle into the digits, then shimmer;
- built from the objects it counts (coins stacking into "$64.6B", users forming "13%", chips forming "38%");
- a mechanical odometer / split-flap board that rattles to the value;
- poured as liquid into digit-shaped glass, or filled like a progress bar inside the glyph;
- drawn by a light trail, laser-engraved, or stamped with an impact;
- a huge number the camera flies *through* (into the hole of a 0 or the dot of a %), which becomes the next world;
- counted by the scene itself (cubes rising, ticks lighting, steps of a chart) with the counter tied to it;
- a number that physically compares: two numbers on a seesaw, or one crushing the other.
Always: exact value, Latin digits, unit and label clear, readable for at least 1 s after it lands.

---

## H · Transitions: many kinds, all spectacular

Not only "zoom in / zoom out". Use at least five different kinds per minute, never the same twice in a row. Sparks:
- dive into a detail that becomes the next world (a dot, a screen, a letter, a button);
- pull-out where the old world turns out to be a tile, a screen or a reflection inside the new one;
- shape match-cut (a circle becomes a coin becomes a planet, same position and size);
- ink bleed / ink spread from an object, paper tear, press roller, shredder, misregistration, inversion slice (see `template/src/trans3.tsx`);
- whip-pan with motion blur into the next world on the same canvas;
- mask reveal through text, a logo silhouette or a UI window;
- fold, unfold, page-turn, card-flip of the whole world;
- shatter into tiles / pixels that rearrange into the next scene;
- liquid or metaball morph between two objects;
- camera roll / gravity flip so the floor becomes a wall;
- an object thrown across frame that "carries" the camera to the next world;
- a UI action (click, swipe, send, scroll) that physically opens the next scene;
- rack focus / depth-of-field shift between foreground and background worlds;
- speed-ramped glitch or time-rewind for twists.

---

## I · Real software, real people (semi-real, never schematic)

- **Software and apps:** when the narration mentions a product or a specific part of it (e.g. ChatGPT's memory settings, Gemini's canvas, a CAPTCHA challenge, YouTube Studio), **research its current real interface first** (official site, help-center screenshots, press images, recent reviews) and recreate that exact screen: layout, icons, labels, colours, fonts, spacing, states. It should look like the real thing, cleaned up and slightly stylised, not a grey wireframe. A clean real screenshot (cropped, sharpened, placed in the world) is also fine. Animate it the way it really behaves (typing, buttons, toggles, loaders).
- **People:** when a real person is named (a CEO, a researcher), use a **real photo** of them (official press photo, company page, or Wikimedia Commons with a reuse licence), cut out cleanly and placed into the designed world (frame, sticker, card, screen). No cartoon stand-ins. Log the source in `public/images/SOURCES.md`.
- **Overall look:** halfway between schematic and real. Designed worlds and motion carry the style; real components (UI, photos, logos, products) carry the truth. Never fully schematic, never raw stock footage.

---

## J · Backgrounds are part of the creativity

- Every world gets **its own tone and texture** within the mono palette: paper, ink (inverted), grey paper, white sheet; halftone, technical-drawing grid, newsprint, typewriter paper, swatch book. Neighbours contrast by inversion, scale, texture and type weight, never by hue. No print furniture (no registration/crop marks, no corner crosshairs, no frame lines, no swatch strips — STYLE_MONO.md § 8).
- The background reacts: it can flood in from an object, crack, fold, scroll, or become part of the next transition.

---

## K · Iterate like a director (mandatory)

A first draft is never the delivery.
1. Build one world at a time. After each world, render stills every ~2 s (`npx remotion still <Comp> out.png --frame=N --scale=0.25`) and **look at them**.
2. Fix anything cramped, cut off, overlapping, static, plain or unclear. Expect two or three rounds per world.
3. When the film is assembled, make a contact sheet of ~24 frames and run the self-test in `TASTE.md`. Score every world 1–5 on: wow moment, clarity (subject understood in 1 s), real things, motion never static, background distinct. **Rebuild every world that scores below 4 on any line.**
4. Deliver the contact sheet and the scores with the film.

---

## 1 · The laws (part of the DNA)

1. **Portal, not cut.** A world ends by diving into one of its own elements. The portal's colour is the next world's background, so the hand-off is invisible. A hard cut is allowed at most once per film, as a deliberate shock.
2. **Every world owns a tone.** Change the whole page per idea (paper ↔ ink ↔ grey, texture, scale). The single accent marks the one key idea of each beat. Never two neighbouring worlds that read the same.
3. **Shapes tell, text labels.** If a word can be an object, it is an object. Allowed text: numbers, names, and labels of ≤ 6 words. No sentences on screen.
4. **Best technique per beat.** No house style. Every world may use a completely different technique, invented for it. Pick whatever makes that sentence hit hardest.
5. **Always alive, never busy.** Something moves in every frame (drift, scroll, pulse, grain), but only ONE thing asks for attention at a time.

---

## 2 · Directing workflow (do it in this order)

### Step 0 · Accent colour (mono edition)
Ask Hossein in one short Persian line which accent colour this film gets, or offer to take it from the thumbnail (`python tools/accent_from_thumb.py thumbnail.jpg`). Set it once in `template/src/style.ts` (`ACCENT`) and write it at the top of the world sheet. Everything else is paper, ink and greys (STYLE_MONO.md).

### Step 1 · Beat map from the voice
- Get word timestamps (`words.jsonl`: `{start, end, text, words:[{w, s, e}]}`) from Whisper or similar.
- Mark **stress words**: numbers, names, contrasts ("but", "instead"), questions, verbs of change (buy, build, fall, grow).
- Group sentences into **ideas** of 4–10 s. One idea = one world. A 60 s voice usually gives 7–10 worlds.

### Step 2 · World sheet (fill this table before writing code)

| # | Time | Idea (one line) | Tone (paper/ink/grey + texture) | Technique | Stress events (word → visual) | Portal out | Wow moment |
|---|---|---|---|---|---|---|---|
| … | | | | | | | | |

Rules for the sheet:
- Write the film's ACCENT hex at the top of the sheet (asked from Hossein or `tools/accent_from_thumb.py`). Tone column: paper / ink / grey + texture; read it top to bottom — inversions and textures must alternate. Add an "Accent on" note per world: the one thing that gets the accent.
- Portal column: the element must exist in the world and be on screen ≥ 0.5 s before the dive.
- Put the biggest visual idea on the biggest number or the twist of the script.

### Step 3 · Tone script
Lay the world tones as a strip and check: paper/ink rhythm, texture contrast between neighbours, exactly one accent object per beat, and a final world that feels like an arrival.


### Step 4 · Build worlds in isolation
One component per world: `WorldN({t})`, 1920×1080, its own coordinates, absolute times in seconds (`lin(t, 48.95, 50.3)`). A world should look finished as a still at its key frame.

### Step 5 · Chain with portals
Wrap worlds with the `Zoom` / `Cam` hand-offs (section 3). Sync every dive to end exactly on the next idea's first word.

### Step 6 · Sound pass, QA pass, render (sections 7–9).

---

## 3 · Code kit (Remotion)

```tsx
const FPS = 30, W = 1920, H = 1080, CX = 960, CY = 540;
const ease = Easing.bezier(0.16, 1, 0.3, 1);      // entrances / moves
const inout = Easing.bezier(0.65, 0, 0.35, 1);    // on-screen travel
const cl = (x: number) => Math.max(0, Math.min(1, x));
const lin = (t: number, a: number, b: number, e = ease) => e(cl((t - a) / (b - a)));
const sp = (t: number, at: number, damping = 13, stiffness = 150) =>
  t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness, mass: 0.8}});
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

// Camera: bring world point (fx,fy) to screen centre at zoom k
const Cam = ({k, fx, fy, bg, children}) => (
  <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', width: W, height: H, transformOrigin: '0 0',
      transform: `translate(${CX - fx * k}px, ${CY - fy * k}px) scale(${k})`}}>{children}</div>
  </AbsoluteFill>
);

// Dive-in portal ending exactly at `at`
const Zoom = ({t, at, dur = 0.55, portal, outer, outerBg, inner, innerBg}) => {
  const e = lin(t, at - dur, at, Easing.bezier(0.55, 0, 0.9, 0.4));
  const k = Math.pow(70, e);
  const fx = mix(CX, portal.x, Math.min(1, e * 1.6)), fy = mix(CY, portal.y, Math.min(1, e * 1.6));
  const e2 = lin(t, at - dur * 0.45, at, ease);   // inner finishes AT the boundary (no jump)
  return (<AbsoluteFill>
    <Cam k={k} fx={fx} fy={fy} bg={outerBg}>{outer}</Cam>
    {e > 0.55 && <AbsoluteFill style={{opacity: cl((e - 0.55) / 0.25)}}>
      <Cam k={mix(0.25, 1, e2)} fx={CX} fy={CY} bg={innerBg}>{inner}</Cam></AbsoluteFill>}
  </AbsoluteFill>);
};

// Pull-out portal: previous world lives inside tile TA of the next world
// <Cam k={mix(W / TA.w, 1, e)} fx={mix(TA.x + TA.w/2, CX, e)} fy={mix(TA.y + TA.h/2, CY, e)} bg={...}>
//   <WorldNext t={t} />   // which renders <WorldPrev t={t}/> scaled by TA.w / W inside TA
// </Cam>

// Dot-matrix text (particles) sampled from a canvas
function useDots(text: string, font: string, w: number, h: number, step: number) {
  const [pts, setPts] = useState<[number, number][] | null>(null);
  const [handle] = useState(() => delayRender('dots ' + text));
  useEffect(() => {
    document.fonts.load(font, text).then(() => document.fonts.ready).then(() => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.font = font;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(text, w / 2, h / 2);
      const d = g.getImageData(0, 0, w, h).data; const out: [number, number][] = [];
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step)
        if (d[(y * w + x) * 4 + 3] > 140) out.push([x - w / 2, y - h / 2]);
      setPts(out); continueRender(handle);
    });
  }, []);
  return pts;
}

// Isometric projection
const iso = (i: number, j: number, z = 0) => ({x: ISO_CX + (i - j) * TW / 2, y: ISO_CY + (i + j) * TH / 2 - z});

// Deterministic randomness only: random(`seed-${i}`) from 'remotion' (never Math.random)
```

Physics without a library: gravity `y = y0 + v0*τ + 0.5*g*τ²`, bounce by mirroring after impact with damping 0.45, spin `r = ω*τ`. Arcs: quadratic/cubic Bézier evaluated by hand; trails = the same curve sampled at `u − i·0.045`.

Animated grain overlay (in this edition use `<Paper>` from `template/src/mono.tsx`, which adds paper fibre + grain):
```tsx
<AbsoluteFill style={{opacity: 0.05, mixBlendMode: 'overlay', backgroundImage:
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' seed='${frame % 7}'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")`}} />
```

---

## 4 · Narration sync rules

- Every stress word gets a visual event within ±0.1 s of its start (`s`).
- Numbers start counting on the number word and land when it ends; if the number can be derived from the visual, derive it.
- World boundaries sit on sentence starts; the dive ends exactly on the first word of the new idea.
- A question in the script = a pause in motion (0.3–0.5 s of stillness, then release).
- The twist / payoff of the script gets the biggest portal of the film.
- Write absolute times in code; retiming is just editing numbers.

---

## 5 · Motion feel

- Objects enter with springs (damping 9–14, stiffness 150–200); overshoot is welcome.
- Camera moves use `inout`; dives accelerate in, worlds decelerate out.
- Stagger groups by 0.03–0.08 s with a spatial order (diagonal, from the focus outward).
- Something always alive: drifting rings, speed lines, scrolling rows, pulsing accents, grain.
- Exits are rare: the portal is the exit.
- Squash & stretch on landings (scale 1.25 → 1 in 0.4 s) when an object lands.

---

## 6 · Sound design

| Event | Sound | Vol |
|---|---|---|
| ordinary dive / pull-out | soft airy swell | 0.12 |
| section dive, climax | whoosh / swoosh | 0.22 |
| object appears | pop, pop-high | 0.2 |
| dial, counter ticks | tick | 0.15 |
| reveal, particles form | sparkle | 0.22 |
| surprise, collapse | impact | 0.25–0.3 |
| money | coin | 0.3 |
| typing | typing | 0.2 |
| final number | ding / chime | 0.2 |

- Local CC0 pack: `public/reelcn/sfx/*.mp3`. Check every file exists before rendering (a 404 kills the render).
- Sparse: in long videos, no repetitive whooshes; sound only on moments that matter. The music-sfx skill wins on conflicts.
- Music bed −22 dB under the voice, calm, no pounding beat (≈ volume 0.04 when the voice averages −18 dBFS).

---

## 7 · Type, language, brand

- Persian labels: Vazirmatn 500–900, `direction: rtl`. Latin names and numbers: Inter 700–900, `direction: ltr`, letter-spacing −0.035em. Digits in Latin.
- Put every counter or Latin word in an `ltr` box, or `$`, `%` and digits flip.
- Labels ≤ 6 words; big numbers 200–300 px.
- No channel logo anywhere (no T), no letterbox bars.
- Companies, products and AI models appear with their **real logos** (see section 10), never with made-up stand-ins.

---

## 8 · QA and render

1. Stills at ~30 timestamps (each world's key frame + mid-dive frames): `npx remotion still Comp out.png --frame=N --scale=0.3`.
2. Contact-sheet them (PIL) and check: one focus per frame, no overlaps, no flipped digits, portal visible before each dive, no empty frames, tones of neighbours contrast, one accent thing per beat, no registration/crop marks, frame lines or swatch strips.
3. Check the dive frames: the portal must fully cover the screen before the inner world appears.
4. Render with `--concurrency` ≤ CPU cores, to `/tmp`, then re-encode `libx264 -crf 22 -pix_fmt yuv420p -movflags +faststart`.

---

## 9 · Anti-patterns

- A dark stage with cards fading in and out (that is the old style; not here).
- Bright multi-colour worlds, pastel pills, gradients, neon; more than one accent hue.
- Registration marks, crop marks, corner crosshair circles, frame lines around the page, colour swatch strips (Hossein's explicit "never").
- Filler: fake body-text bars, decorative captions, moving background tapes; more than one tag per world.
- Kinetic typography doing the storytelling.
- Plain, safe ideas; slow pacing; only zoom-in/zoom-out transitions; numbers shown as plain text.
- Schematic grey wireframes in place of a real app's interface; cartoon stand-ins for real people.
- The same transition twice in a row, or any motion pattern repeated (see section C).
- Two things animating for attention at once.
- Decorative motion unrelated to the narration.
- Fake data: if you show a number, it is the narrator's number.

---

## 10 · Real logos (always the real thing)

Whenever the narration names a company, product or AI model (ChatGPT, OpenAI, Gemini, Claude, DeepSeek, Qwen, SoftBank, Toyota, Sony…), show its **official logo**, found on the internet, not an invented shape.

**Where to get them, in this order**
1. **Simple Icons** — clean single-path SVGs; the brand hex is in the npm package's `data/simple-icons.json`. Fetch with `curl -A 'Mozilla/5.0' https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/<slug>.svg` (the simpleicons.org CDN may block scripts). Verified slugs (Dec 2026): `openai`, `googlegemini`, `claude`, `anthropic`, `deepseek`, `qwen`, `toyota`, `sony`. Not there: `softbank` → use step 2 or 3.
2. **The brand's own press / media kit** (search "<brand> press kit logo svg"). Best quality, correct versions.
3. **Wikimedia Commons** SVG (`commons.wikimedia.org`, search "<brand> logo svg"), check the file history is the current logo.
4. **lobehub icons** for AI models and labs (`https://github.com/lobehub/lobe-icons`, npm `@lobehub/icons-static-svg`) — covers Chinese labs (Qwen, Kimi/Moonshot, Zhipu GLM, Doubao, MiniMax, Hunyuan, ERNIE, Baichuan, Yi…).

**How to use them**
- Download into `public/logos/<slug>.svg` with `curl`, open the file and verify it is an SVG of the right, current logo (not a 404 page, not an old version).
- Keep a `public/logos/SOURCES.md` line per logo: name, URL, date fetched.
- Render with `<Img src={staticFile('logos/openai.svg')} />` or inline the SVG so you can animate its paths (stroke-draw the mark, then fill).
- Respect the logo: original proportions and shape, shown in ink, white or the film's accent (this edition is monochrome), clear space around it, never stretched, never redrawn.
- Logos may live *inside* the system: on a glass pill, on a chip in the wall, on a card being thrown, as the portal itself (dive into the OpenAI knot, come out in the next world).
- If no trustworthy logo is found, use the name in its brand typeface style (Inter bold) on a neutral chip, and note it in SOURCES.md. Never fake a logo.

---

---

## 11 · One signature invention per film (mandatory)

Every film must contain **one idea nobody has seen in the previous films**. Before building, write a short pitch:

```
FILM CONCEPT
Accent: (one hex, asked or from the thumbnail) · Tone script: (paper/ink/grey per world)
Signature invention: (the one new trick of this film)
Biggest moment: (which word, which portal, why)
Joke / surprise: (one)
```

Note each film's invention so the next film does something else.
