---
name: music-sfx
description: Choose and mix the music score and sound effects for a Hossein Trexu video: a calm, licensed, multi-track score and soft iPhone-like SFX synced to One-Take Portal Motion events. Use when scoring, cueing SFX for, or mixing a video.
---

# Music & SFX Skill

Read `../../CHANNEL.md` (Audio) and `/SKILL.md` (One-Take Portal Motion: section 5 Narration sync rules, section 7 Sound design). The narration is always the clearest thing in the mix.

## 1 · Music
- Mood: **calm, distinctive, cinematic**: ambient, soft piano, pads, light texture. **No driving or pounding beats, no epic hits.**
- **Several tracks per video**, changing at section boundaries with 2–4 s crossfades; never one track for the whole video.
- **Fresh tracks every video**: never reuse a track from an earlier video. Keep `used-tracks.md` (title, source, licence, video).
- Energy and polish **rise toward the climax**, then settle for the ending.
- Level: about **−22 dB under the narration**. Duck under speech; let it come up a little in pauses and on title/portal moments.
- Licensing: only music with a clear **commercial / YouTube-monetization** licence (e.g. Kevin MacLeod CC BY with the exact credit, YouTube Audio Library, paid libraries). Write the required credit into the description.
- Match the video's mood and accent (e.g. Japanese-tinged instruments for the Japan video).

### Score plan template
| Section (from `sync_notes.md`) | Time | Track | Mood | Energy 1–5 |
|---|---|---|---|---|
| Hook + promise | 00:00–01:10 | A | sparse pad, curious | 2 |
| Body 1–2 | 01:10–06:30 | B | soft piano | 2–3 |
| Body 3–4 | 06:30–11:00 | C | warmer, light pulse (no drums) | 3 |
| To be fair | 11:00–13:00 | B' or D | reflective | 2 |
| Climax | 13:00–16:00 | E | fullest, still calm | 4–5 |
| Ending + end screen | 16:00–end | A' | settle, resolve | 2 |

## 2 · SFX character
- iPhone-like: soft taps, glassy ticks, muted plucks, gentle airy swells. Original or licensed (CC0 packs are fine); **never ripped from iOS**.
- **Sparse and consistent**: roughly one sound every 2–4 s; group staggered lists into one sound. Dense SFX (one per tiny motion, hundreds per video) sounds cluttered and unprofessional.
- Small drawn elements (an X, a check) get their own quiet sound.
- Whooshes **only at important moments**; no repetitive zoom whooshes.
- Level: clearly audible but soft, ≈ −18 to −24 dB under the voice; short soft attacks, gentle low-pass on highs.

## 3 · SFX palette for One-Take Portal Motion
The portal camera dives into a detail every ~4–10 s. `/SKILL.md` section 7 puts a whoosh on every dive; on a 15–20 min voice-over that becomes a repetitive whoosh every few seconds, which the owner dislikes. For full-length channel videos, use **two tiers** instead (the owner's rule wins over the generic table):

| Event | Sound | Notes |
|---|---|---|
| Ordinary world-to-world dive | very soft airy swell or low "breath" (≈ −26 dB) | vary 3–4 samples; skip it when the dive is under a dense sentence |
| **Section dive** (new chapter) or the big climax dive | one real whoosh / riser into a soft landing | the only true whooshes in the video |
| Object pop / pill appears | soft tap or pop | one per group, not per item |
| Check / X drawn | quiet tick / muted pluck | always its own sound |
| Counter | quiet ticks that slow down + soft final ding | ding on the word's end time |
| Chart bars / cube rise | rising plucks | one phrase per chart |
| Money / physics throw | soft coin | on landing |
| Prompt typing (UI theatre) | light key taps, low level | |
| Big reveal / surprise | gentle impact or sparkle | ≤ 1 per section |

Keep the palette identical across the video so it feels designed. Per video you may re-tune its colour (e.g. wooden/bell textures for Japan, glassy for AI).

## 4 · Cueing
- Generate the SFX cue list **from the same event times that drive the visuals** (`words.jsonl` + the motion code's absolute seconds), so sound never drifts.
- Cue sheet format: `time_s, event, sample, gain_dB` (e.g. `193.10, section_dive, whoosh_soft_02, -20`).
- After building the list, thin it: if two cues are < 1.5 s apart, keep the more important one.
- Check every SFX file exists before rendering (a missing file stops a Remotion render).

## 5 · Final mix
- Narration always clearest; check on phone speakers **and** headphones.
- Master to about **−14 to −16 LUFS integrated**, true peak ≤ −1 dBTP.
- Listen to the hook, one mid-video section, the climax and the end screen in full.

## Quality gate
- [ ] ≥ 3 tracks, none used before, all with monetization-safe licences and credits written down.
- [ ] Music ≈ −22 dB under the voice; no beat, no epic hit.
- [ ] Energy curve rises to the climax, then settles.
- [ ] Average ≥ 2 s between SFX; whooshes only on section/climax dives.
- [ ] Every X/check has its sound; counters end on a ding.
- [ ] Loudness −14 to −16 LUFS, TP ≤ −1 dBTP.

## Common mistakes
- One track looping for 18 minutes.
- Music creeping up during speech (it was too loud once; the rule now is −22 dB).
- A whoosh on every portal dive.
- Sounds placed by ear after the fact, drifting from the motion.
- Forgetting the licence credit until upload day.

## Hand-off
- → `title-description`: exact music credits.
- → `upload-publishing`: final mix inside the render; confirm no copyright claim after processing.
