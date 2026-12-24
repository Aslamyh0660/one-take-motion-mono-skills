---
name: voice-audio-prep
description: Prepare the host's raw narration for editing: denoise and level it, remove service jingles, tighten silences, and produce word-level timestamps for One-Take Portal Motion sync. Use whenever a new voice file arrives.
---

# Voice & Audio Prep Skill

Read `../../CHANNEL.md` (Audio). Narration is king: everything downstream (visuals, music, SFX) is timed to the file this skill produces, so it must be final before any animation starts.

## 0 · Intake
- Keep the **original file untouched**; work on copies (`voice_raw.*` → `voice_clean.wav`).
- Note format, sample rate, length, and whether it already carries a cleaning service's jingle.
- **A file without a cleaning service's jingle is raw.** Always clean it unless the owner says it is already done. (A noisy upload once went out because this step was skipped.)

## 1 · Clean
Recommended chain (Auphonic or any equivalent):
- AutoEQ / filtering on.
- Dynamic denoise ~12 dB, medium; remove reverb.
- Adaptive leveler.
- Loudness normalization to **−16 LUFS** (podcast/mobile), true-peak auto.
- Output WAV 16-bit (or 24-bit), 48 kHz.

Local fallback (ffmpeg) if no service is available:
```bash
ffmpeg -i voice_raw.wav -af "highpass=f=80,afftdn=nr=12,loudnorm=I=-16:TP=-1.5:LRA=7" -ar 48000 voice_denoised.wav
```

## 2 · Remove jingles and ads
- Free plans of cleaning services often add a jingle/ad at the **start and end**. Always remove it.
- Find it by ear **and** on the waveform; cut at a zero crossing with a 10–20 ms fade.
- Re-listen to the first and last 10 s.

## 3 · Tighten pacing
- Shorten long silences between sentences to about **0.3–0.6 s**; slightly longer (≈0.8 s) is fine before a new section.
- Keep breaths natural (lower them a little, don't delete them all); **never cut inside a word**.
- Remove false starts and repeated sentences when the host re-read a line; keep the best take.
- Do this **before** building visuals: the visuals are synced to the tightened voice.

## 4 · Word timestamps
- Transcribe with word-level timestamps (Whisper / faster-whisper, language `fa`).
- Export `transcript.json` as a list of `{word, start, end}`; also export the segment form the motion skill uses, `words.jsonl` with `{start, end, text, words:[{w, s, e}]}` (see `/SKILL.md`, section 1 step 1 and section 5 Narration sync rules).
- **Check names and numbers against the script**: Whisper often mis-hears Latin names and digits. Fix the text, keep the times.
- Times in absolute seconds from the start of `voice_clean.wav`.

## 5 · Portal sync notes (for the animator)
One-Take Portal Motion places world boundaries on **sentence starts** (the dive ends on the first word of the new idea), fires events within ±0.1 s of stressed words, and holds 0.3–0.5 s of stillness after a question. Produce `sync_notes.md` with:
- Every sentence start time (candidate world boundaries).
- Section starts (match the script's headings) → used for chapters and music changes.
- Key numbers and names with their word start/end (counters start on the word and land at its end).
- Pauses ≥ 0.6 s that were kept on purpose (good spots for a portal dive and its sound).
- Questions in the narration (motion pauses) and the twist/payoff sentence (gets the biggest portal of the film).

Example line:
```
[03:12.40] section «چرا ژاپن جا موند؟» starts
[03:27.85–03:28.60] "64.6" (counter) · [03:29.10] pause 0.7 s → portal dive
```

## 6 · Exports
| File | Use |
|---|---|
| `voice_clean.wav` (48 kHz) | master narration |
| `transcript.json` / `words.jsonl` | motion sync, captions |
| `sync_notes.md` | animator + music/SFX cueing |
| `captions.srt` (optional) | Persian captions for upload |
| note | total length (mm:ss) and loudness |

## Quality gate
- [ ] No hiss, hum, mouth clicks or room echo; level steady.
- [ ] Narration intelligible on phone speakers.
- [ ] No jingle/ad at start or end.
- [ ] No silence longer than ~0.8 s unless intentional; no clipped words.
- [ ] Integrated loudness ≈ −16 LUFS, true peak ≤ −1 dBTP.
- [ ] Names and numbers in the transcript match the script.
- [ ] Original file still untouched.

## Common mistakes
- Assuming the file is already clean.
- Tightening silences after the animation is built (everything drifts).
- Over-denoising until the voice sounds metallic; lower the reduction instead.
- Trusting Whisper's spelling of English names.

## Hand-off
- → One-Take Portal Motion (`/SKILL.md`): `voice_clean.wav`, `words.jsonl`, `sync_notes.md`.
- → `music-sfx`: section start times and portal-dive pauses for music changes and the SFX palette.
- → `title-description`: section start times as draft chapters (final times come from the final edit).
