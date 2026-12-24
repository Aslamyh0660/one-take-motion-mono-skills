# One-Take Portal Motion · Monochrome Editorial · Channel Skills

> **The camera never cuts. Every world is born inside a detail of the last one.**

![preview](docs/preview.jpg)

**This is the monochrome editorial edition** of [one-take-motion-skills](https://github.com/Aslamyh0660/one-take-motion-skills): same workflow, audio, music/SFX, channel rules and tools; only the look of videos and thumbnails changes — paper white, ink black, greys and **one accent colour per film** (a single config value, asked at the start or derived from the thumbnail). Read [`STYLE_MONO.md`](STYLE_MONO.md).

**نسخه‌ی سیاه‌وسفید اِدیتوریال:** همه‌چیز مثل ریپوی اصلی است، فقط سبک ویدیو و تامبنیل: کاغذ سفید، جوهر مشکی، چند خاکستری و فقط یک رنگ تأکید برای هر فیلم.

A complete, agent-readable production kit for a Persian-language tech/AI explainer YouTube channel: one bold motion-graphics system plus every step from topic to analytics. Give this repo to any AI agent (Claude Code, Codex, Cursor, Hark…) and it can direct and build the whole video.

**مجموعه اسکیل کامل چنل:** یک سبک موشن‌گرافی «یک‌برداشت پورتالی» (دوربین هیچ‌وقت کات نمی‌زند و هر صحنه از دلِ یک جزئیاتِ صحنه قبل زاده می‌شود) به‌اضافه همه مراحل ساخت ویدیو، از انتخاب موضوع تا تحلیل آمار.

---

## What's inside

| Path | What it does |
|---|---|
| [`STYLE_MONO.md`](STYLE_MONO.md) | **The visual style (binding):** palette, variable ACCENT, halftone, paper transitions, focus rule, the never-list |
| [`examples/mono-short/`](examples/mono-short/) | The approved mono Short (38 s): video, contact sheet, world sheet, Remotion source |
| [`tools/accent_from_thumb.py`](tools/accent_from_thumb.py) | Derive the film's accent colour from its thumbnail |
| [`SKILL.md`](SKILL.md) | **One-Take Portal Motion** — the style DNA only (laws, never-repeat rules, real logos, sync, sound, code kit, QA). All ideas are left to the AI |
| [`examples/OneTake.tsx`](examples/OneTake.tsx) | One past film, kept only as a technical code example; its ideas are not to be reused |
| [`FROM_HARK.md`](FROM_HARK.md) | **Read first.** A letter from Hark, the agent that made the approved films: how it works with Hossein, ideas, SFX, music, delivery. Become this agent |
| [`BEHIND_THE_SCENES.md`](BEHIND_THE_SCENES.md) | The technical side: tools, audio pipeline, code structure, smooth-motion helpers, transitions, render and checks |
| [`template/`](template/) | Ready Remotion project: `kit.tsx` toolkit (easing, springs, transitions, particle text, SFX helper), skeleton film, fonts |
| [`TASTE.md`](TASTE.md) | **Read second.** How the owner judges a film: what he loved, what he rejected, the self-test |
| [`assets/sfx/`](assets/sfx/) | The soft SFX pack used in the approved films (MIT, from reelcn) |
| [`tools/`](tools/) | transcribe.py (Persian word timestamps), tighten_silences.py, mix_music.py, stills.sh, contact_sheet.py |
| [`examples/llm-film/`](examples/llm-film/) | A complete approved 68 s film: video, contact sheet, world-by-world sheet, Remotion source |
| [`references/`](references/) | Six launch-film clips that set the creativity level (absorb the gene, never copy a shot) |
| [`CHANNEL.md`](CHANNEL.md) | Channel profile: audience, tone, visual identity, fixed rules |
| [`skills/topic-ideas`](skills/topic-ideas/SKILL.md) | Find and score video topics |
| [`skills/narration-script`](skills/narration-script/SKILL.md) | Write the Persian narration (with visual beats for the portals) |
| [`skills/voice-audio-prep`](skills/voice-audio-prep/SKILL.md) | Clean the voice, get word timestamps |
| [`skills/music-sfx`](skills/music-sfx/SKILL.md) | Music bed and SFX palette |
| [`skills/thumbnail`](skills/thumbnail/SKILL.md) | Monochrome editorial thumbnails: style DNA, layout, real logos, checklist (example in `examples/thumbnails/`) |
| [`skills/title-description`](skills/title-description/SKILL.md) | Titles, descriptions, tags |
| [`skills/upload-publishing`](skills/upload-publishing/SKILL.md) | Private upload → approval → publish |
| [`skills/analytics-review`](skills/analytics-review/SKILL.md) | Weekly CTR / retention review |

## Pipeline

```
topic-ideas → narration-script → voice-audio-prep → SKILL.md (One-Take motion) → music-sfx
           → thumbnail → title-description → upload-publishing → analytics-review
```

## Run the example

```bash
npm i remotion @remotion/cli react react-dom
# put the voice at public/jp_voice.wav, a music bed at public/reel_bed.wav,
# SFX mp3s at public/reelcn/sfx/, fonts Vazirmatn + Inter loaded in Root.tsx
npx remotion render OneTake out/onetake.mp4 --concurrency=2
```

## Fixed channel rules (short)

- Shapes carry the story; on-screen text is only short labels.
- Persian text: Vazirmatn. Latin names and numbers: Inter, Latin digits.
- No channel logo in videos, no letterbox bars.
- Music calm, about −22 dB under the voice.
- Every upload is private first; publishing only after approval.
