# BEHIND_THE_SCENES.md · How Hark actually builds the films (the technical side)

`FROM_HARK.md` is how I think. This file is how I **build**: the machine, the tools, the code structure, the commands, and the tricks that make motion smooth. Hossein never sees any of this; you have to do all of it yourself, silently, and only hand him the finished video.

No cloud video service, no After Effects, no paid API. Everything runs locally in a Linux sandbox with free, open tools. That's why it's reproducible.

---

## 1 · The machine and the tools

| Tool | Version I used | What for |
|---|---|---|
| Linux sandbox | 2 CPU cores, no GPU | everything runs here |
| Node.js | 22 | runs Remotion |
| **Remotion** | 4.0.548 | the motion graphics: React components rendered frame by frame by a headless Chrome that Remotion downloads itself |
| React / TypeScript | 19 / 5.6 | writing the worlds |
| **ffmpeg** | 7.1 | cutting and fading audio, loudness checks, grabbing frames, final checks |
| Python 3 + numpy, scipy, soundfile, pyloudnorm | | silence tightening, music mixing with ducking |
| **faster-whisper** (model `medium`, int8, CPU) | | Persian transcription with word timestamps |
| Pillow (PIL) | | contact sheets, resizing stills |
| Auphonic (web, free plan) | | voice cleanup, done before I get the file (or I run it) |

Setup from zero:
```bash
cp -r template my-film && cd my-film
npm install                      # remotion, react, fonts loader
cp ../assets/sfx/*.mp3 public/sfx/
pip install faster-whisper numpy scipy soundfile pyloudnorm pillow
npx remotion studio              # optional: live preview in a browser
```

## 2 · The audio pipeline (before any visuals)

1. **Trim** the Auphonic jingle and **tighten silences** (pauses over 0.6 s become ~0.4–0.55 s, with 12 ms crossfades, so it stays natural):
   `python tools/tighten_silences.py auphonic.wav voice.wav <start_s> <end_s>`
2. **Cut the part** the film covers, with tiny fades so it doesn't click:
   `ffmpeg -ss 81.3 -t 68.3 -i voice.wav -af "afade=t=in:d=0.05,afade=t=out:st=67.95:d=0.35" -ar 48000 -ac 2 public/voice.wav`
3. **Transcribe** with word timestamps:
   `ffmpeg -i public/voice.wav -ac 1 -ar 16000 v16.wav && python tools/transcribe.py v16.wav words.jsonl`
   Then print every word with its second (`word@12.34`). That list is my timeline: every animation is keyed to these numbers.
4. **Music bed** (see `FROM_HARK.md` §5): cut, fade, and `loudnorm=I=-37` so it sits ~22 dB under the voice. Long videos: `tools/mix_music.py` (several tracks, crossfades, ducking under speech, gentle energy rise).

## 3 · How the code is structured (why it's smooth)

Look at `template/src/kit.tsx` and `examples/llm-film/LLM.tsx`.

**Everything is a pure function of time.** In each frame: `const t = useCurrentFrame() / FPS;` and every position, size, colour and opacity is computed from `t`. No CSS animations, no `setTimeout`, no `Math.random()` (use Remotion's `random('seed')`). That's what makes it smooth, deterministic and renderable in parallel.

**The five helpers I use for almost all motion:**
```ts
const ease  = Easing.bezier(0.16, 1, 0.3, 1);      // fast start, soft landing: my default "Apple" curve
const inout = Easing.bezier(0.65, 0, 0.35, 1);     // for camera moves and transitions
const lin = (t, a, b, e = ease) => e(clamp((t - a) / (b - a)));   // 0→1 between second a and b
const sp  = (t, at, damping = 12, stiffness = 160) =>               // spring that starts at second `at`
  t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness, mass: 0.7}});
const mix = (a, b, k) => a + (b - a) * k;          // interpolate any number
```
- Pop-ins: `scale = sp(t, word.s)` (springs overshoot slightly, that's the "alive" feel).
- Moves: `x = mix(x0, x1, lin(t, a, b))`.
- Lower damping (6–9) = bouncier hits (stamps, landings). Higher (13–15) = calm entrances.
- Micro-motion: add `Math.sin(t * speed + i) * small` to positions so nothing is ever perfectly still.

**One component per world**: `const W3: React.FC<{t: number}> = ({t}) => ...` drawing its own background, objects and labels with absolute positions on a 1920×1080 canvas (`<Abs x y s r o>` centres an element at x,y with scale, rotation, opacity).

**The master component** picks what to draw from `t`, and during a transition draws both worlds through a transition component:
```tsx
if (t < 13.25) v = <W2 t={t} />;
else if (t < 13.95) v = <Dive t={t} at={13.75} px={CORE.x} py={CORE.y} a={<W2 t={t}/>} b={<W3 t={t}/>} bBg="#FF8A3D" />;
else if (t < 19.2) v = <W3 t={t} />;
```
Both worlds keep receiving the global `t`, so motion continues through the transition.

**Transitions** (all in `kit.tsx`): `Dive` (exponential zoom into a point, `k = 40^e`, next world grows from a circle), `Flip` (rotateY with perspective), `Roll` (rotate 90° + scale), `Whip` (translateX + motion blur via `filter: blur()`), `Tiles` (grid of tiles each showing a piece of the next world, staggered scale+rotate from the centre), `Morph` (shrink the old world into a corner while a `clip-path: circle()` reveals the new one), `Cross`. Make new ones; don't only use these.

**Camera**: a world can live inside a `div` with `transform: translate(...) scale(k)` and `transformOrigin: 0 0`; animating `k` and the focus point gives dives and pull-outs.

**Particle numbers**: `useDots(text, font, w, h, step)` draws the text on a hidden canvas, samples the filled pixels into points (waits for fonts with `delayRender`/`continueRender`), then each particle flies from a random start (`random('p'+i)`) to its point with a staggered `lin`.

**Real logos**: SVGs in `public/logos/`, drawn with a CSS mask so I can colour them with the brand colour:
`<div style={{background: '#4D6BFE', WebkitMaskImage: `url(${staticFile('logos/deepseek.svg')})`, WebkitMaskSize: 'contain', ...}} />`. Multi-colour logos: `<Img src={staticFile(...)}/>`.

**Mono edition:** use `template/src/style.ts` (ACCENT), `mono.tsx` (Paper, Halftone, Tag, Stamp, TypeMask, Inv) and `trans3.tsx` (paper transitions). Logos via the same CSS mask, coloured INK, white or ACC.

**Texture**: a film-grain overlay (SVG `feTurbulence` as a background image, opacity ~0.045, `mix-blend-mode: overlay`, seed changes per frame) on top of everything. Background patterns are CSS: `radial-gradient(#color 3px, transparent 3px)` with `background-size: 40px 40px` for dots, two `linear-gradient`s for a grid.

**Fonts**: loaded in `Root.tsx` with `@remotion/fonts` from `public/fonts` (Vazirmatn for Persian, Inter for Latin and numbers, JetBrains Mono for code). Persian text gets `direction: 'rtl'`; numbers and Latin go in their own `ltr` element so digits never flip.

**Sound inside Remotion**: `<Audio src={staticFile('voice.wav')} />`, the bed, and each SFX in a `<Sequence from={frame}>` (helper `S(at, name, vol)` in `kit.tsx`). Remotion mixes them into the MP4.

## 4 · The look-fix-look loop (the part other agents skip)

```bash
bash tools/stills.sh Film 1.5 4 6.3 9.5 11 12.8 14.6     # quarter-size stills → /tmp/stills/sheet.jpg
```
Then I **open the contact sheet image and look at it**. I fix what's wrong (overlaps, things off-screen, empty frames, unreadable text, two worlds that look alike), re-render the same seconds, and look again. A world usually takes two or three rounds. Still renders take a few seconds each, so this is cheap; do it constantly.

## 5 · Final render and checks

```bash
npx remotion render Film out/film.mp4 --concurrency=2 --codec=h264 --crf=20 --audio-bitrate=192k
```
(68 s at 1080p takes ~5 minutes on 2 cores; `remotion.config.ts` sets JPEG frames at quality 95.)

Then:
- `python tools/contact_sheet.py --video out/film.mp4 /tmp/final.jpg 24` and look at it once more.
- Loudness: `ffmpeg -nostats -i out/film.mp4 -af ebur128 -f null - 2>&1 | grep -A3 Integrated` → aim for about −15 to −16 LUFS, voice always clear.
- Duration of video and audio match: `ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 out/film.mp4`.

## 6 · Performance and gotchas I hit

- 2 cores: keep render concurrency at 2; stills at `--scale=0.25` for checking.
- Thousands of DOM elements are fine (the 625-block grid rendered without trouble), but avoid heavy CSS `filter: blur()` on huge layers for long stretches; use it only during short transitions.
- Check every SFX file exists before rendering; a missing file fails the whole render (once a file 404'd and I had to swap it).
- Fonts must be loaded before measuring text (`document.fonts.load` inside `delayRender`).
- Never trust a time from memory: re-read `words.jsonl` for every stress word.
- Keep a `SOURCES.md` for logos and an `AUDIO_CREDITS.md` for music as you go, not at the end.

## 7 · Delivery

Only the finished MP4 goes to Hossein (plus a one-line note on what's new). He never needs to see code, commands or file paths.
