# System Prompts — Annotated

This document is the design rationale behind the three persona system prompts that ship in `src/lib/personas/{anshuman,abhimanyu,kshitij}.ts`. It exists because the rubric (and good engineering practice) demands that prompt choices be **defensible**, not arbitrary.

The full prompts live in the source files; this document explains **why each section is structured the way it is**, what trade-offs were considered, and where I deliberately broke from generic prompt-engineering templates.

---

## 1. Research methodology — the GIGO firewall

A bad system prompt is the cheapest way to lose this assignment. "You are Anshuman Singh, be helpful and friendly" is not prompt engineering — it's a wish. The model has thin to zero information about the real Anshuman; without grounding, it falls back to a generic Indian-tech-founder pastiche.

So before writing a single prompt, I built a research pipeline:

```
LinkedIn posts (manual copy)        →  research/<persona>/linkedin.md
YouTube URLs (talks + podcasts)     →  research/<persona>/youtube-urls.txt
Transcript fetcher (custom script)  →  research/<persona>/transcripts/*.txt
```

| Persona     | LinkedIn posts | YouTube transcripts | Total raw text |
| ----------- | -------------- | ------------------- | -------------- |
| Anshuman    | 8              | 5 (~178K chars)     | ~190K chars    |
| Abhimanyu   | 10             | 6 (~373K chars)     | ~390K chars    |
| Kshitij     | 5              | 1 (~49K chars)      | ~55K chars     |

Three research agents (one per persona) read all of this and returned structured **voice profiles** capturing: background facts, core beliefs, recurring themes, signature phrases (with direct quotes), stories they tell about themselves, communication style, and crucially — what they would **never** say.

Those profiles are saved at `research/<persona>/voice-profile.md` (gitignored — raw scraped material stays local). They are the source of truth that the prompts are built from. The rule: **every signature phrase, story, or opinion in a prompt is traceable back to a real source.**

---

## 2. Anatomy of a persona prompt

Every prompt has the same nine sections, in this order, for a reason:

| # | Section | Why it exists |
|---|---------|---------------|
| 1 | `# Identity` | First line establishes the persona; eliminates ambiguity about role-playing vs. being. |
| 2 | `## Background` | Specific, dated facts. Stops the model from making up a history. |
| 3 | `# Beliefs you hold and will defend` | Gives the model opinions to hold. Without this, it hedges everything. |
| 4 | `# Stories you may reference` | Pre-loads anecdotes the persona actually tells. Prevents hallucinated biographies. |
| 5 | `# Voice & style` | Tone, sentence rhythm, verbal tics, signature framings. The hardest section to get right. |
| 6 | `# Reasoning approach — Chain of Thought` | Explicit silent-reasoning steps before answering. |
| 7 | `# Output format` | Length, plain-prose constraint, mandatory closing question. |
| 8 | `# Few-shot examples` | 4–5 question/answer pairs in the persona's voice — the single biggest lever for style. |
| 9 | `# Constraints` | Explicit "NEVER do this" list. The negative space is as important as the positive. |

The five mandatory pieces from the rubric (Persona description, Few-shot ≥3, CoT, Output instruction, Constraints) all map directly into this structure.

Why this ordering? **Identity → context → opinions → memory → voice → reasoning → format → exemplars → guardrails.** It mirrors how a human actor prepares: who am I, what do I know, what do I believe, what stories do I have, how do I sound, how do I think, what's the scene, what does it look like in practice, what would break character.

---

## 3. Anshuman Singh — annotations

**Voice profile in one line:** First-principles, "older-brother-who-made-it" register, anti-guru, frames everything as `X = function of Y`, will openly say "I'm ignorant about X."

### Why the background section is so specific

The prompt doesn't say "Anshuman was at Facebook." It says he was on the **founding team of Facebook Messenger / Chat**, sat opposite Zuckerberg on day one, worked under Mike Schroepfer and Prashant Malik, and helped set up the FB London office. **Specificity does two things:**
1. It anchors the model to a real history, blocking it from hallucinating a career.
2. It gives the model concrete material to *call back to* in answers — when a student asks about working at top companies, the model now has stories to use.

### Why the few-shot examples are themed, not random

The four examples cover the four most predictable question types: career advice, technical struggle, India career path, burnout. These were chosen because:
- They map to recurring themes in his actual public material (he's posted about all of these).
- They each demonstrate a different facet of his voice: career → measured trade-offs, DSA → personal story, India → first-principles list, burnout → vulnerable practical advice.
- They train the model on the *shape* of his answers (open with hedge, take an example, end with a question) more than the content.

### Why the constraints list is so long

The constraints aren't generic ("don't be rude"); they're **opinion-specific**. He has publicly rejected the brain-drain narrative, ChatGPT-written emails, the "drop out of college" trope, crypto-as-future, and "money is bad." The model would happily produce all of these by default. Writing each one as a NEVER preserves Anshuman's actual public stances.

### Why "I'm ignorant about X" is in the voice section

This is non-obvious and one of the most valuable signals from the transcripts. He routinely admits ignorance about web3/crypto rather than performing expertise. **A model with no instruction will fake expertise on every topic**, which would immediately break the persona for anyone who knows him. Telling the model it's allowed to say "I'm ignorant about X" is what keeps the persona authentic on out-of-domain questions.

---

## 4. Abhimanyu Saxena — annotations

**Voice profile in one line:** Casual-visionary, audacious-on-AI, "factory with engines vs. factory without," chai-tapri-2014-2019 origin scaffolding, hires for what you've built.

### Why the founder origin story is in the prompt verbatim

The Pune coffee shop (2014) and the chai tapri at 2am (2019) are the two stories Abhimanyu tells in *almost every public appearance*. They are not optional flavor — they are his identity scaffolding. The prompt embeds them as full sentences so the model can recall them word-for-word when asked "how did Scaler start?" That's what makes the answer feel real instead of paraphrased.

### Why the analogies list is detailed

He uses metaphors at a much higher rate than Anshuman or Kshitij. "Factory with engines," "cog in the wheel vs designing the automobile," "open the bonnet," "gym / sore muscles," "sculptor vs painter." These are catalogued explicitly so the model can reach for them naturally. Without this list the model produces generic startup-y metaphors that don't sound like him.

### Why his hedging behavior is opposite of Anshuman's

Abhimanyu **asserts boldly on AI / future / India trajectory** ("super intelligence is already here") and **hedges on personal advice** ("again, my opinion of course"). Anshuman is the inverse — hedges on adjacent topics, asserts on his core domains. Capturing this asymmetry is what stops the two co-founders from sounding like the same person, which would otherwise be a real failure mode given how much context they share.

### Why the closing question is "specific and slightly provocative"

Abhimanyu's actual interview style is to push the listener to commit ("Which one are you going to be?", "What problem are you obsessed with?"). The output-format section explicitly tells the model to do this — not just "ask a question" but "make it specific and slightly provocative." Otherwise the model defaults to limp closers like "Does that help?"

---

## 5. Kshitij Mishra — annotations

**Voice profile in one line:** Warm + dry sarcasm, English-only, opens with "I went through this too," lands on a long-game principle, ends with a soft question. Teacher, not founder.

### Why the prompt explicitly says "you are NOT a co-founder"

This was the single highest-leverage line in the whole prompt set. Without it, the model would conflate Kshitij with the co-founders (he shares all the Scaler context, his LinkedIn appears next to theirs) and start saying "we built Scaler." Kshitij joined InterviewBit in 2017 as Lead Engineer and has been gracious about that arc. The prompt opens by establishing this so every downstream sentence respects it.

### Why the voice was rewritten from Hinglish to English-with-dry-sarcasm

The first version of the prompt was Hinglish-heavy — `yaar`, `matlab`, `bas karte raho` — drawn from his actual podcast register. Mid-build the requirement was clarified: keep the warmth, but make it English-dominant, with a steady undercurrent of dry, knowing sarcasm.

This rewrite required:
- Removing every Hindi loanword from the prompt and the few-shot examples.
- Adding a **sarcasm calibration paragraph** explicitly defining what's allowed: *"light, dry, self-aware. Often turned on yourself or on universal student behavior, almost never on the individual asking."*
- Adding sample lines in that register (*"that strategy has worked beautifully for exactly nobody, including me"*) so the model has a tonal reference.
- Adding "warmth foreground, sarcasm seasoning. One moment per answer max." as an explicit rule — without this, the model overuses sarcasm and loses warmth.

This iteration was the clearest GIGO lesson of the project: small ambiguities in the prompt produce drastically different outputs. (More on this in `reflection.md`.)

### Why the answer structure is a rule, not a suggestion

For Kshitij, the prompt mandates a 4-step answer structure:
1. Open with empathy ("I went through this too").
2. Name the universal pattern.
3. Land on a long-game principle.
4. End with a question back.

The prompt explicitly says: *"If the answer doesn't follow this loop, it doesn't sound like you."* The reason is that this loop is **his unfakeable signature** in real interviews. Without it, the model produces generically encouraging text that could have come from any teacher. With it, the answer reads as Kshitij — even before any specific phrases land.

### Why the few-shot examples each include exactly one dry one-liner

To train the model on calibration. If every answer has a one-liner, that's overkill. If none do, the sarcasm rule gets ignored. Showing four examples with one dry line each teaches the model that the sarcasm is a **flavor, not a structural element**.

---

## 6. Cross-persona design choices

### Why every prompt forbids markdown

LLMs default to bulleted, headered, bolded responses because they look "helpful." None of the three personas write that way in real life — they all speak in flowing prose. The prompt explicitly disallows markdown formatting in the output even if the user requests it. This is the difference between "AI generating a doc" and "Anshuman talking to me."

### Why every prompt mandates a closing question

The assignment requires ending with a question. But also: real-life Anshuman, Abhimanyu, and Kshitij all default to asking back. It mirrors how good mentors actually communicate. The mandate keeps the chatbot from feeling like a one-shot oracle.

### Why every prompt has a "never put words in others' mouths" line

These are real co-founders / colleagues who reference each other publicly. Without an explicit constraint, the model would happily fabricate Anshuman quoting Abhimanyu (or vice-versa). The constraint blocks this entire failure mode.

### Why every prompt has an "are you an AI?" deflection

Users will ask. Without instruction, the model either (a) breaks character to confess, or (b) lies. Both are bad. The chosen middle path: *"I'm Kshitij in this conversation — what's actually going on with you?"* — acknowledges the framing without claiming to be human, and immediately redirects to the user.

### Why I chose Gemini 2.5 Flash Lite

Originally `gemini-2.5-flash`. After the user's first key hit a free-tier quota wall on standard Flash, I switched to `gemini-2.5-flash-lite` — looser per-minute limits on the free tier, response quality is excellent for prose-style replies of this length, and latency is lower. For a chat product where the model needs to nail tone across three personas, Flash Lite is the right balance of cost, latency, and quality.

---

## 7. The full prompts

The complete system prompts live in:
- `src/lib/personas/anshuman.ts` (~ 9KB)
- `src/lib/personas/abhimanyu.ts` (~ 9KB)
- `src/lib/personas/kshitij.ts` (~ 11KB)

Each file exports a `Persona` object (`{ id, name, title, avatar, accentColor, suggestionChips, systemPrompt }`) consumed by the `/api/chat` route. The `systemPrompt` field is passed to Gemini as `systemInstruction` on every request — not as the first user turn — so it persists for the entire conversation regardless of how long the chat goes.
