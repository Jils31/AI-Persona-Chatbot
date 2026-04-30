# Reflection

## What worked

The best decision on this project was treating prompt-writing as a **research problem first, an authoring problem second**. Instead of typing "You are Anshuman Singh, be helpful and friendly," I built a small ingestion pipeline: copy LinkedIn posts into a per-persona folder, paste YouTube URLs into a text file, run a script that pulls full transcripts. Three research agents then read it all — roughly 600KB across the three personas — and returned structured voice profiles with direct quotes, recurring themes, signature analogies, and the things each person *would never say*.

That changed everything downstream. When I wrote Abhimanyu's prompt, I wasn't inventing how he sounds — I was lifting "factory with engines vs. factory without," "infinite token budget," and "the chai tapri at 2am in Pune" straight from his own posts. The outputs, tested live, actually sound like the people instead of a generic Indian-tech-founder pastiche.

The second thing that worked: structuring every prompt with the same nine sections in the same order — identity, background, beliefs, stories, voice, reasoning, format, exemplars, constraints. This wasn't stylistic; it was a debugging tool. When Kshitij sounded off mid-build, I could rewrite one section knowing exactly which knob controlled which behavior.

## What GIGO taught me

GIGO is so widely repeated that I underestimated how literal it is. The clearest moment was iterating on Kshitij. Version 1 was Hinglish-heavy — `yaar`, `bas karte raho`, Hindi sentences in the few-shot examples — drawn faithfully from his real podcast register. The model produced exactly that. When the requirement changed to "English-dominant, warm with dry sarcasm," I had to remove every Hindi token, rewrite all five examples, and add a **sarcasm calibration paragraph** explicitly defining the register: *"light, dry, self-aware. Aimed at universal student mistakes or your own past self, never at the individual asking."*

The new prompt produced lines like *"that strategy has worked beautifully for exactly nobody, including me"* — exactly the register asked for. Same model, same temperature; only the input changed. The delta between thoughtful and lazy input is enormous for the same number of words on the page.

The constraints section taught the same lesson. Generic "don't be rude, don't lie" was useless — the model wasn't lying, it was confidently echoing the brain-drain narrative and suggesting ChatGPT for emails, both positions Anshuman has publicly rejected. Replacing generic constraints with **specific opinion-level NEVERs**, backed by which post rejected them, fixed the failure mode in one pass.

## What I would improve

**Streaming responses** would replace the 5-second wait with tokens arriving as they're generated — much better feel for chat.

**Per-persona memory across sessions.** Switching personas resets the conversation today (per spec), but a real product would remember I'd introduced myself to Anshuman last week. A small session-keyed store would unlock this.

**Tighter rate-limit UX.** Gemini's free tier is aggressive (~10 RPM). The friendly 429 works, but a countdown plus auto-retry-with-backoff would feel like the product is being patient, not broken.
