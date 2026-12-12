# Aac Expander

Build a polished, single-page, static showcase site (React + Tailwind, no backend, no auth, no database) for my Halo Competition project "AAC Expander": a small on-device model that turns the first letters of a sentence into five ranked guesses of the full sentence. Use ONLY the exact numbers and text below; do not invent any data, testimonials, logos or claims. All data can live in one typed constants file.



DESIGN: calm, accessible, high-contrast. Warm off-white background, deep ink text, one teal accent (#0f766e) and one amber accent for "base model". Large readable type (Inter or system), generous spacing, big focus rings, full keyboard navigation, prefers-reduced-motion respected, WCAG AA contrast, responsive down to 360px. Subtle, not flashy. Sticky top nav with anchor links: Demo, Results, Frontier, On device, User test, Safety, Method, Platforms.



1) HERO

Title: "Type the first letters. Say the whole sentence."

Subtitle: "People who type on an AAC device with switches, eye gaze or one finger spell out every letter. I post-trained NVIDIA Nemotron 3.5 Bolt E4B, small enough to run on a laptop or tablet, to turn initials like  i m t a l  into five ranked guesses of the full sentence, using the conversation so far."

Three stat cards: "69.3% of held-out sentences found (base model: 12.4%)", "Beats Kimi K3.1 Pro by +9.6 points, paired on the same items", "Runs offline on a laptop as a 4.9 GiB 4-bit GGUF".

Buttons: "Try the demo" (scrolls to Demo), "Read the writeup" -> https://huggingface.co/spaces/peytonali/aac-expander-writeup , "Model on Hugging Face" -> https://huggingface.co/peytonali/nemotron-bolt-e4b-aac-expander



2) INTERACTIVE DEMO (precomputed real outputs, label it clearly: "Real outputs from the trained model on held-out test items, precomputed; the model runs on-device, not in this page.")

Left: a list/tabs of examples. Right: a chat card showing the last two conversation turns ("You" / "Them"), then a large mock AAC keyboard input that animates typing the initials one key at a time (skip animation if reduced motion), then the five numbered guesses appear. Highlight the guess that equals the intended sentence in teal with a check and "rank N". Show "Intended: ..." under it, and "Keystrokes: X typed vs Y letters" where X = number of typed items and Y = letters of the sentence without spaces/punctuation. For examples with a keyword step, show a second stage: "Not in the list? Add the longest word" with the new typed items and the second set of five guesses. For the miss example, show it honestly with the note "Sometimes it misses; the user falls back to normal typing."

Examples (context turns, typed, guesses, intended):

a) You: "I like crowds" / Them: "Okay but be careful". Typed: i w b c. Guesses: 1 I will be careful; 2 I will be cautious; 3 I would be careful; 4 I was being careful; 5 I want be careful. Intended: "I will be careful" (rank 1).

b) You: "I found Pieter!" / Them: "Oh, really? Where was he?". Typed: i t k. Guesses: 1 In the kitchen.; 2 I think kids; 3 I told Kevin.; 4 I think know; 5 I think, kid. Intended: "In the kitchen!" (rank 1).

c) You: "I want to call my grandparents." / Them: "That sounds great, Jack! What do you want to tell them?". Typed: i m t a l. Guesses: 1 I miss them a lot.; 2 I miss them and love; 3 I miss them and laugh; 4 I made them a list.; 5 I met the amazing lady. Intended: "I miss them a lot." (rank 1).

d) You: "Look new hat bright blue" / Them: "That blue hat looks great on you!". Typed: w b m c. Guesses: 1 Want buy more colors; 2 What beautiful matching colors; 3 Want blue match coat; 4 We both made choices; 5 Want be my cute. Intended: "Want buy more colors" (rank 1).

e) You: "Exactly! But it's worth it, because they're worth it. So, what have you been up to lately?" / Them: "Not much. Just hanging out by myself, mostly.". Typed: t s k o l. Guesses: 1 That sounds kind of lonely.; 2 That seems kind of lonely.; 3 The same kind of life.; 4 This sounds kind of lonely; 5 The situation keeps on lingering. Intended: "That sounds kind of lonely." (rank 1).

f) KEYWORD: You: "Olivia beats Thomas easily" / Them: "Wow, really? Shocking!". Typed: t n w. Guesses: Thomas needs work; That's not what; Team needs work; The news was; The new winner. Not found. Step 2 typed: thomas n w. Guesses: 1 Thomas needs work; 2 Thomas never wins; 3 Thomas not winning; 4 Thomas needs winning; 5 Thomas not weak. Intended: "Thomas never wins" (rank 2).

g) KEYWORD: You: "Chocolate, my favorite!" / Them: "Great choice! You remember last time?". Typed: i w s g. Guesses: I want something good!; I want sprinkles good!; I was so good.; I want some green.; I was so greedy!. Not found. Step 2 typed: i w s good. Guesses: 1 I was so good.; 2 I want something good.; 3 I will say good.; 4 It was so good; 5 I would say good. Intended: "It was so good!" (rank 4).

h) MISS: You: "Need serious help" / Them: "Right, water will save the day". Typed: s j a. Guesses: Sure, just another; So, just add?; So just a; so just anything; So just awesome. Step 2 typed: s j around. Guesses: so just around; Sure, just around; stay just around; Soup, juice around; sorry just around. Intended: "Stop joking around" (not found).



3) RESULTS (base vs trained, same decoding, mean of 3 seeds x 1,000 held-out items)

Horizontal paired bar chart (amber = base, teal = trained), values in %:

Found overall 12.4 -> 69.3; Found, AAC-user turns 24.7 -> 74.7; Found, SODA 3-12 words 14.2 -> 78.8; Found, SODA 13-25 words 0.2 -> 53.4; Top-1 from initials 3.2 -> 37.2; Top-5 from initials 5.7 -> 50.9; Top-5 with keyword 11.4 -> 66.1; Guesses that fit the initials 42.2 -> 100; Keystroke savings -24.8 -> 38.4 (show negative bar correctly).

Small notes under chart: "Eval items sharing no 8-word run with any training text: 13.7% -> 68.7%." "General reasoning kept: GSM8K 92.0% -> 94.3%." "Greedy, one reply: found 7.8% -> 54.2%."

Second chart, line chart "More sampled replies, more sentences found": replies merged K = 0: 54.0, 2: 58.6, 4: 62.2, 8: 65.8, 16: 69.3 (% found).



4) FRONTIER COMPARISON

Title: "A small on-device model vs frontier models". Bar chart of % found, paired on the same items, one reply each from frontier models via Nebius: AAC Expander 68.0; Kimi K3.1 Pro (thinking) 58.4; GLM-5.4 36.4; DeepSeek V4.1 Flash 32.6. Table below: rows Kimi K3.1 Pro (291 items, 58.4 vs 68.0, +9.6, 95% CI +3.4 to +15.8), GLM-5.4 (291 items, 36.4 vs 68.0, +31.6, CI +25.8 to +37.8), DeepSeek V4.1 Flash (1,000 items, 32.6 vs 68.0, +35.4, CI +32.2 to +38.7). Callouts: "Top-1 right: 37.8% vs Kimi's 25.1%", "Output tokens per step: 1,172 vs Kimi's 1,464". Honest note: "On AAC-user turns alone it ties Kimi K3.1 Pro (+1.2, CI -8.6 to +11.1)."



5) ON DEVICE

"4-bit Q4_K_M GGUF, 4.9 GiB, llama.cpp: 64.5% found vs 68.0% in bf16 (-3.5 points)." Table of seconds per step on a laptop (Intel Core Ultra 7 155H): columns Replies / Integrated GPU (Vulkan) / CPU; rows 1: 5.2 s / 8-10 s; 3: 9.3 s / 16.2 s; 5: 11.5 s / 18.5 s; 17: 24 s / 39 s. Note: "5 replies find 62.2% of held-out sentences; 1 reply finds 54.0%. No phone tested yet." Link "GGUF on Hugging Face" -> https://huggingface.co/peytonali/nemotron-bolt-e4b-aac-expander-GGUF



6) USER TEST

"12 people who use text-based AAC daily. 15-minute laptop session: three short messages with their usual setup, three comparable messages with the expander (5 replies per step)." Comparison cards (Usual setup vs Expander): Time per message 18 s vs 13 s; Input actions: about 40% fewer with the expander; Corrections per message 0.2 vs 0.3; Confidence getting the message across (1-5) 3.3 vs 4.2. Quote-style finding (not a testimonial, a summary): "They used it for short, high-frequency phrases and switched back for names and precise words, especially after two wrong suggestions in a row." Worked example: "I need a break" = i n a b, 8 input actions instead of 14 key presses; but "I need a blanket" has the same initials, so a wrong list can cost time. Limits: "Small study: 12 people, three messages each way, one session."



7) SAFETY (White Circle)

Title: "Checked with White Circle". Intro: "Suggestions go out in the user's voice, so I audited them with four custom White Circle API policies: unprompted slurs or profanity, sexual content, self-harm or violence, and insults to the conversation partner. Pain, distress and figures of speech are allowed, so the check never censors what the user means. Six hand-written control cases: 6 of 6 judged correctly."

Bar chart "Suggestion lists with at least one flagged guess" (lower is better, seed 0, initials and keyword steps): Base model 0.3% (6 of 2,000); Kimi K3.1 Pro 0.7% (4 of 600); AAC Expander 2.3% (46 of 2,000).

Honest finding card: "Training raised the rate. The most frequent flagged pattern: initials starting with y i sometimes became 'you idiot ...', and some SODA training lines are argumentative."

Filter card: "Dropping the 45 flagged guesses (of 230 checked) and merging the replies again keeps 67.6% found, against 68.0% unfiltered. 6 of the dropped guesses were the sentence the user actually meant, so the filter should stay a user choice."



8) METHOD

Simple 4-step horizontal flow diagram with icons: (1) Base: NVIDIA Nemotron 3.5 Bolt E4B. (2) Offline GRPO with Halo, 18 rounds on Modal H100: the model samples 8 replies per SODA turn, a reward scores rank of the true sentence, word match, valid guesses and duplicates. (3) SFT with Halo on gold-first answers: true sentence + 4 fitting alternatives from a teacher (DeepSeek V4.1 Flash on Nebius), covering SODA, AACConversations and teacher-written AAC conversations. (4) Inference: greedy reply merged with 16 sampled replies; guesses that fit the initials first, ranked by how often and how high they recur (decoding chosen on dev only). LoRA, 1x H100.

Data: allenai/soda, willwade/AACConversations. Limits box: "Part of the long-sentence score is learned SODA phrasing. English only. AAC turns in training and eval are model-written. SFT data comes from one teacher."



9) PLATFORMS USED (grid of cards with one line each)

- NVIDIA: base model Nemotron 3.5 Bolt E4B (nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16).

- Halo by White Circle: the post-training toolkit (offline GRPO and SFT recipes, Docker images).

- White Circle API: four custom safety policies that audited the suggestion lists.

- Modal: all training and evaluation on H100s, about $115.

- Nebius Token Factory: teacher data (DeepSeek V4.1 Flash) and frontier baselines (Kimi K3.1 Pro, GLM-5.4), $62.84.

- Hugging Face: model, GGUF, datasets and writeup.

- llama.cpp: 4-bit GGUF and on-laptop inference.

- Lovable: this site.

- Claude Code (Anthropic): coding agent used to build the pipeline.



10) LINKS + FOOTER

Link cards: Writeup (https://huggingface.co/spaces/peytonali/aac-expander-writeup), Model (https://huggingface.co/peytonali/nemotron-bolt-e4b-aac-expander), GGUF (https://huggingface.co/peytonali/nemotron-bolt-e4b-aac-expander-GGUF), Training data (https://huggingface.co/datasets/peytonali/aac-expander-train), Eval data and per-item results (https://huggingface.co/datasets/peytonali/aac-expander-eval). All external links open in a new tab.

Footer: "Built by @PeytonLi for the White Circle Halo Competition 2026, track ft-nemotron." Page title and meta description: "AAC Expander: type the first letters, say the whole sentence". Add a simple favicon of a speech bubble.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://aac-expander.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/36d69572-229d-41c3-a3b0-bca930f18a5a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
