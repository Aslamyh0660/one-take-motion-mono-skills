---
name: title-description
description: Write the YouTube title, description, chapters, tags and pinned comment for a Hossein Trexu video. Use when a script or final edit is ready and needs its YouTube metadata.
---

# Title & Description Skill

Read `../../CHANNEL.md` first. Most views come from Browse, so the title (with the thumbnail) decides whether the video gets watched at all.

## 1 · Title
- One short Persian sentence, a **plain why/what question**, literal, little metaphor. Under ~60 characters.
- Good: «چرا هوش مصنوعی نمیتونه خودشو بهتر کنه؟»، «کپچا دقیقاً با کلیک‌های تو چیکار می‌کنه؟»، «چرا ژاپن هوش مصنوعی نداره؟»
- A **big name** or a **big number** helps. Reference hit: «معمای ۱۶۷ ساله ریمان با کلاد حل شد؟».
- **Never start with «آیا» or «چطوری».** No clickbait the video doesn't pay off.
- **Different from the thumbnail text**: the title is the clear question; the thumbnail is the punchline. Never repeat its words.
- Statement titles did far worse than question titles; default to a question.

### Process
1. Write 3 options. 2. Check each against the gate below. 3. Pick one and give the reason in one line.

| Option | Question? | Name/number? | ≤ 60 chars | Differs from thumb |
|---|---|---|---|---|
| «…؟» | ✓ | ✓ | ✓ | ✓ |

## 2 · Description (Persian)
Template:
```
{Line 1: the question, restated plainly}
{Line 2: the promise: what the viewer will understand}

{One short paragraph on what the video covers, 2–4 sentences.}

⏱ فصل‌ها
00:00 {hook heading}
01:12 {section}
...

📚 منابع
- {primary source title}: {link} ({date})
- ...

🎵 موسیقی
{exact credit lines required by each licence}

{the video's question to viewers} نظرت رو تو کامنت‌ها بنویس.
اگه دوست داری ویدیوهای بعدی رو از دست ندی، کانال رو سابسکرایب کن.

#هوش_مصنوعی #{topic} #{topic2}
```
Rules:
1. The first ~150 characters show in search and under the video: put the question and promise there.
2. **Chapters** use timestamps from the **final edit** (not the raw voice): first one 00:00, at least 3, each ≥ 10 s, titled like the script's section headings.
3. **Sources**: primary sources first, with links.
4. **Music credits** exactly as the licence requires (e.g. Kevin MacLeod CC BY lines).
5. A line inviting comments with the video's question, and a subscribe line.
6. 2–3 hashtags at the end (#هوش_مصنوعی plus topic tags).
7. Latin digits for numbers; foreign names may keep the English in parentheses.

## 3 · Tags
- 15–25 tags: Persian and English, topic names, company/model names, people, broad terms (هوش مصنوعی، AI، علوم کامپیوتر), the channel name (Hossein Trexu).
- Example (CAPTCHA): کپچا، reCAPTCHA، هوش مصنوعی، AI، یادگیری ماشین، برچسب‌گذاری داده، Luis von Ahn، گوگل، Google، Waymo، ماشین خودران، بینایی ماشین، computer vision، Hossein Trexu…

## 4 · Other Studio fields
- Category: Science & Technology. Language: Persian. Captions language: Persian.
- Not made for kids. Paid promotion: no, unless true. Altered/synthetic content disclosure only if true.
- **Pinned comment**: the video's question to viewers + a pointer to a related older video (e.g. «اگه ویدیوی ریمان رو ندیدی، اونم با همین ماجرا گره خورده.»).

## 5 · Deliverable (`metadata.md`)
Title (+ 2 alternates with reasons), description, chapters, tags (comma-separated), pinned comment, and Studio field values: ready to paste.

## Quality gate
- [ ] Title is a plain question, no «آیا»/«چطوری» start, ≤ ~60 characters.
- [ ] Title shares no punchline words with the thumbnail.
- [ ] Chapters match the final edit; 00:00 first; ≥ 3; each ≥ 10 s.
- [ ] Every source is linked; music credits are exact.
- [ ] 15–25 tags; 2–3 hashtags.
- [ ] Nothing promised that the video doesn't deliver.

## Common mistakes
- Chapters from the raw voice file (times drift after silences are tightened and the intro is edited).
- Metaphor titles («داره خودشو میخوره!» as a title was rejected).
- Missing licence credit.
- Hashtags or tags stuffed with unrelated trending terms.

## Hand-off
→ `upload-publishing` with `metadata.md`, the thumbnail and the final render. Keep 1–2 title alternates for a later test (`analytics-review`).
