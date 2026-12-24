---
name: topic-ideas
description: Find, verify and pitch the next video topic for the Hossein Trexu channel (Persian AI & computer-science documentaries). Use when asked for video ideas, the next topic, a weekly content plan, or when a news item might make a video.
---

# Topic Ideas Skill

Read `../../CHANNEL.md` first. The goal is a topic that wins the click in Browse (the channel's main traffic source) and still teaches something lasting.

## 1 · What a good topic is
- **AI / computer science / tech at its core.** Other sciences (physics, biology, math, economics) only as a layer inside the story.
- **Fresh and surprising**: a new paper, a new release, a strange benchmark result, a company move with a hidden reason, an unexpected failure. Lesser-known beats famous.
- **Trend is the door, principle is the house.** A news hook that opens into a lasting idea the viewer learns.
  - CAPTCHA story → how human labelling trains AI.
  - Japan's AI gap → scaling laws, chips, qubits.
- **Big name + big number + mystery** performs best. Reference hit: «معمای ۱۶۷ ساله ریمان با کلاد حل شد؟» (~38K views).
- Enough depth for **15–20 minutes**: at least 3 extra layers beyond the headline.
- **Visual potential**: the story can be told with objects, shapes and numbers that can become worlds and portals (see `/SKILL.md`, One-Take Portal Motion). A topic that is only abstract talk is weaker.

### Avoid
- Overused explainers: tokenization, hallucination, "black box", AI scheming, randomness, "what is an LLM".
- Pure math-proof topics unless there is a strong AI angle and a human story.
- Anything already covered on the channel, or a straight copy of a big English channel's angle.

## 2 · Where to look (check dates; prefer the last 7–14 days)
- AI lab blogs and GitHub: OpenAI, Anthropic, Google DeepMind, Meta AI, Mistral, DeepSeek, Qwen, Sakana AI.
- arXiv (cs.AI, cs.LG, cs.CL, cs.CR), Hugging Face papers / trending.
- Tech news: The Verge, Ars Technica, MIT Technology Review, Wired, The Information, Hacker News front page.
- Newsletters the owner subscribes to (AI/tech digests) and trending YouTube tech videos (for gaps, not copies).

## 3 · Verify before pitching
- [ ] Opened the **primary source** (paper, repo, official post), not only a news summary.
- [ ] Wrote down date, numbers and names exactly as the source gives them.
- [ ] Marked each key claim: **confirmed** / **claimed** / **unknown** (not peer-reviewed, research preview, denied by X…).
- [ ] Checked the channel has not covered it.
- [ ] The angle differs from the big English channels.
- [ ] Found the "twist": the part most people get wrong or haven't heard (e.g. the self-driving-car CAPTCHA claim is unproven).

## 4 · Scoring (quick, 1–5 each)
| Criterion | Question |
|---|---|
| Click | Is there a big name, a big number or a mystery for the title and thumbnail? |
| Fresh | Is it from the last two weeks, or little-known? |
| House | Does the viewer leave with a lasting principle? |
| Depth | Are there 3+ science layers for 15–20 min? |
| Visual | Can it become objects, worlds and portals? |

Pitch only ideas scoring ≥ 18/25. Recommend the highest; break ties with Click.

## 5 · Pitch format (send 3–5 ideas)
For each idea:
1. **Title**: a short, plain why/what question in Persian (see `title-description`). Never starting with «آیا» or «چطوری».
2. **Hook in one line**: the surprising fact or number.
3. **The house**: the principle the viewer understands by the end.
4. **Science layers**: 2–3 extra layers that make it a 15–20 min video.
5. **Thumbnail idea**: two-line text (white line 1 + big accent line 2), the hero shape on the left, one subtle indirect symbol, suggested accent colour.
6. **Portal idea**: the through-line object and one or two portal moments (e.g. "the CAPTCHA tile becomes a data centre").
7. **Sources**: links with dates, and what is confirmed vs. claimed.

Then recommend one, with the reason and the next upload slot (Tue/Sat 18:30 Tehran).

### Example (one pitch)
> **عنوان:** «کپچا دقیقاً با کلیک‌های تو چیکار می‌کنه؟»
> **هوک:** People spent ~819 million hours on reCAPTCHA (UC Irvine study).
> **خانه:** Human labelling is the hidden fuel of machine learning.
> **لایه‌ها:** history of CAPTCHA (Luis von Ahn) · how labels train vision models · the unproven self-driving-car claim · what bots can already solve.
> **تامبنیل:** «مجانی» (white) / «کار کردی!» (cobalt blue), robot + 3×3 grid, cobalt accent.
> **پورتال:** one traffic-light tile → a world of labelled images.
> **منابع:** paper + Google's old reCAPTCHA page, with dates.

## Common mistakes
- Pitching a headline without a "house" (news that expires in a week).
- Numbers from a news article that differ from the paper.
- A title starting with «آیا» or «چطوری», or a metaphor title instead of a plain question.
- Five ideas from the same lab or the same week's single story.
- Forgetting to say which claims are unverified.

## Hand-off
Once the owner picks a topic → `narration-script` gets: the chosen title, the hook, the house, the layers, the twist, the portal idea and the verified source list.
