# TASTE.md · The channel owner's taste (read before every film)

The rules in `SKILL.md` say *what* the style is. This file says *how the owner judges it*: what he loved, what he rejected, and why. It is the memory of many rounds of feedback. An agent that reads only the rules makes dry, lifeless films; an agent that also absorbs this file makes films he approves.

## The one-sentence version

> Make it feel like a fast, inventive launch film printed in ink on paper (one accent colour) where every second something surprising happens to a **real**, recognisable thing, and the viewer always understands what is being talked about.

## What he loved (do more of this)

- **The OneTake film (`examples/OneTake.tsx`)** and **the LLM film (`examples/llm-film/`)**: called the best motion graphics so far. Worlds inside worlds, dives through details, particle numbers, a bill coming out of ChatGPT, a slot machine for the next word.
- **Numbers as spectacles.** "$64.6B" assembled from tiny dots was a favourite moment. He wants every number shown in a special, different way.
- **Crazy, varied transitions**, short-form (TikTok/Reels) energy and fast rhythm.
- **Monochrome editorial (2026-12-24 update).** He found the old films too colourful and loved the mono v3 Short («وای این عالییییی بود»): paper white, ink black, greys, ONE accent, halftone photos, paper tear / press / type-mask / ink-bleed transitions, newspaper and form worlds. Backgrounds still change every world, by tone and texture instead of hue. See `STYLE_MONO.md`.
- **Focus.** One thing to look at per beat; he rejected a busy first cut («خیلی شلوغه… نمی‌دونم تمرکزمو کجا بذارم»).
- **Real things**: real logos fetched from the internet, the real interface of an app, real photos of named people. Halfway between schematic and real.
- Soft, clean, iPhone-like SFX on actions; calm, distinctive music well under the voice.

## What he rejected (never do this)

- **Dry and lifeless**: a correct but plain film from another AI using this skill. Safe ideas, slow pacing, only zoom-in/zoom-out, numbers as plain text. No creativity = failure, even if every rule is followed.
- **Copying**: a film where each part was a shot from one of his reference clips. Take the level, never the shot.
- **Far-fetched creativity** («پرت و شوت»): CAPTCHA "pick the traffic lights" shown as a street intersection instead of the CAPTCHA grid. Creativity must never change what a thing is.
- **Text-driven motion** (kinetic typography carrying the story) – he called it «افتضاح». Shapes, objects and real UI carry the story; text only as short labels.
- **Schematic grey wireframes** in place of a real app; cartoon stand-ins for real people; fake or redrawn logos.
- Repetitive whooshes; one SFX on every tiny motion; loud or epic music.
- The channel's T logo anywhere in the video; letterbox bars.
- Registration marks / crosshair circles in the corners, thin frame lines joining them, colour swatch strips («این‌ها رو کلاً حذف کن»). Never.
- Bright multi-colour worlds (the old look) and clutter: filler text bars, several labels at once, moving background tapes.

## How he judges a film (self-test before you deliver)

Watch your render as if you were him:
1. In the first 3 seconds, is there something I have never seen before?
2. Does every world make me go "ooh" at least once?
3. Is every number a show?
4. Did the page change with each world (paper ↔ ink, texture, scale), with one accent thing per beat?
5. Did I ever see the same move twice?
6. Is every company, app and person the real one?
7. Do I always know what he is talking about, even with the sound off?
8. Is there one obvious place to look in every frame?
9. Zero registration marks, crop marks, frame lines, swatch strips?
If any answer is "no", the film is not done.

## Working like the agent who made the approved films

That agent did not follow rules mechanically. It:
- read the narration word by word with timestamps and found the **stress words**, then made every one of them an event;
- asked, for each sentence, "what is the real thing here, and what is the most surprising thing it could do?" and threw away its first idea;
- built one world at a time, **rendered stills every ~2 s, looked at them, and fixed** what was ugly, cramped, cut off or static, usually two or three rounds per world;
- treated the film as a director would: rhythm, contrast between worlds, a rising energy towards the end.
Do the same. Plan for iteration; a first draft is never the delivery.
