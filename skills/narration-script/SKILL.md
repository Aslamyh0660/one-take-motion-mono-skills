---
name: narration-script
description: Write the Persian narration script ("دیالوگ") for a Hossein Trexu video: a long, casual, flowing voice-over for a 15–20 minute AI/CS documentary, written with One-Take Portal Motion beats in mind. Use when asked to write, rewrite, extend or polish a video script.
---

# Narration Script Skill

Read `../../CHANNEL.md` first. The script is read aloud by the host as a voice-over over One-Take Portal Motion graphics (`/SKILL.md`). Write for the ear first, and for the camera second.

## 1 · Length and shape
- **2,700–3,000 words** (≈ 15–20 min at the host's pace). A ~1,000-word draft is too short.
- Themed **section headings** (short, curiosity-driven) so the editor can make chapters. Flow:
  1. **Hook** (first 20–30 s): the most surprising fact or question, told as a scene.
  2. **Promise**: gently say what the viewer will understand by the end. **No self-introduction**: never «من حسینم», never the host's name.
  3. **Body**: 4–6 sections, each adding a new layer (history, how it works, numbers, a second science layer, who wins/loses).
  4. **To be fair** («انصافاً…»): the other side, limits, what is unproven.
  5. **Climax**: the big idea, a little philosophical, the energy peak.
  6. **Ending**: short recap → one question for viewers to answer in the comments → ask to subscribe → close with exactly:
     «تا ویدیوی بعد، روز خوبی داشته باشید، بدرود!»

## 2 · Voice and language
- **Very casual, conversational Persian**, as if talking to a friend (semi-colloquial: «می‌خوام بگم»، «یعنی چی؟»، «حالا فکر کن…»).
- **Every sentence complete, with a verb.** Smooth, story-like prose in flowing paragraphs. No clipped fragments (no lone «نتیجه؟», no telegraphic lists).
- Rich **everyday Iranian analogies** (bazaar, taxi, exam night, grandma's recipe, queue at the bakery) and cinematic similes.
- One idea per paragraph; explain hard ideas visually («تصور کن یه…»).
- Separate **facts** from **guesses** clearly («این تأیید شده»، «این فعلاً فقط ادعاست»).
- **Numbers in Latin digits**: 819، 6.1، 64.6 میلیارد دلار.
- **Foreign names in Persian followed by English in parentheses** so the host pronounces them right: لوئیس فون آن (Luis von Ahn)، سافت‌بانک (SoftBank).
- **No bracketed visual cues or stage directions** inside the narration text.
- No exaggeration beyond the sources; keep hedges («احتمالاً»، «حدوداً»).

Good: «حالا فکر کن هر بار که روی یه چراغ راهنمایی کلیک کردی، داشتی بی‌مزد برای یه شرکت کار می‌کردی.»
Bad: «نتیجه؟ کار مجانی.» (fragment, no verb)

## 3 · Write for the portal camera
One-Take Portal Motion splits the voice into **worlds** of ~4–10 s (one or two sentences) and dives from one world into the next through a detail. Help it without writing any cues in the text:
- **Concrete nouns.** Each paragraph should name at least one object the camera can show (a coin, a dial, a traffic light, a chip). Abstract paragraphs leave the animator with nothing.
- **Clean sentence starts.** World boundaries sit on sentence starts, so start a new idea with a new sentence, not a long chain of «و…و…».
- **Portal sentences.** Section transitions should pass through a detail: «و همین یه دونه کلیک، ما رو می‌بره به یه انبار بزرگ داده.» The last object of one section becomes the first world of the next.
- **A through-line object.** Mention the video's central object (the Riemann zeta line, Japan's red sun, the CAPTCHA tile) in the hook, a few times in the body and again in the climax.
- **Stressed numbers.** Put the key number near the end of its sentence so a counter can land on it.
- **Questions and the twist.** A spoken question becomes a short stillness on screen, and the script's twist/payoff gets the biggest portal of the film, so make the twist one clear sentence.
- **Breathing room.** After a big reveal, follow with one short complete sentence before the next idea; it gives the dive and its sound a moment.

## 4 · Facts
- Every number, date and name from a primary source opened while writing; keep a source list at the end of the file (not read aloud).
- If a claim is disputed, say so in the script.

## 5 · Deliverable (one file, `script.md`)
1. Persian script: headings + paragraphs.
2. Sources (links + dates), under a `---` line, not read aloud.
3. **Beat sheet** (English, for the animator, separate from the script): one line per section → through-line object, 1–2 portal moments, the key number, suggested world colours with the thumbnail accent as anchor.
4. Word count and estimated length in minutes.
5. 3 title options and 3 thumbnail-text options (see `title-description`, `thumbnail`).

## Quality gate (all must pass)
- [ ] 2,700–3,000 words.
- [ ] No «من حسینم» and no host name anywhere.
- [ ] No fragment sentences; every sentence has a verb.
- [ ] All digits Latin; every foreign name has the English in parentheses.
- [ ] No brackets or stage directions in the spoken text.
- [ ] A "to be fair" section exists; facts vs. guesses are labelled.
- [ ] Ends with exactly «تا ویدیوی بعد، روز خوبی داشته باشید، بدرود!»
- [ ] Every section names at least one showable object.

## Common mistakes
- Old style from earlier prompts (1,100–1,500 words, «من حسینم» intro, numbers in words, one sentence per line): superseded, do not use.
- Too formal/written Persian («می‌باشد»، «لذا»).
- Facts from secondary articles with rounded or wrong numbers.
- A climax that only repeats the body instead of lifting to the big idea.

## Hand-off
- → Host records the voice; → `voice-audio-prep` (cleaning, silences, word timestamps) using this script to check names and numbers.
- The beat sheet goes to the animator for One-Take Portal Motion (`/SKILL.md`) and to `music-sfx` (section boundaries, climax).
- Title/thumbnail options go to `title-description` and `thumbnail`.
