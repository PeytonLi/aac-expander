export const LINKS = {
  writeup: "https://huggingface.co/spaces/peytonali/aac-expander-writeup",
  model: "https://huggingface.co/peytonali/nemotron-bolt-e4b-aac-expander",
  gguf: "https://huggingface.co/peytonali/nemotron-bolt-e4b-aac-expander-GGUF",
  train: "https://huggingface.co/datasets/peytonali/aac-expander-train",
  eval: "https://huggingface.co/datasets/peytonali/aac-expander-eval",
  code: "https://github.com/PeytonLi/halo/tree/work/aac",
  site: "https://github.com/PeytonLi/aac-expander",
} as const;

/** The live model: aac/demo_app.py on Modal, the 4-bit GGUF on one L4. */
export const DEMO_ENDPOINT = "https://lipeyton2006--aac-expander-demo-demo-web.us-east.modal.run";

export interface Stage {
  label?: string;
  typed: string[];
  guesses: string[];
  /** 1-based rank of the intended sentence, or null when not in this list */
  rank: number | null;
}

export interface Example {
  id: string;
  title: string;
  kind: "direct" | "keyword" | "miss";
  you: string;
  them: string;
  intended: string;
  stages: Stage[];
}

const t = (s: string) => s.split(" ");

export const EXAMPLES: Example[] = [
  { id: "a", title: "I will be careful", kind: "direct", you: "I like crowds", them: "Okay but be careful", intended: "I will be careful",
    stages: [{ typed: t("i w b c"), guesses: ["I will be careful", "I will be cautious", "I would be careful", "I was being careful", "I want be careful"], rank: 1 }] },
  { id: "b", title: "In the kitchen!", kind: "direct", you: "I found Pieter!", them: "Oh, really? Where was he?", intended: "In the kitchen!",
    stages: [{ typed: t("i t k"), guesses: ["In the kitchen.", "I think kids", "I told Kevin.", "I think know", "I think, kid."], rank: 1 }] },
  { id: "c", title: "I miss them a lot.", kind: "direct", you: "I want to call my grandparents.", them: "That sounds great, Jack! What do you want to tell them?", intended: "I miss them a lot.",
    stages: [{ typed: t("i m t a l"), guesses: ["I miss them a lot.", "I miss them and love", "I miss them and laugh", "I made them a list.", "I met the amazing lady."], rank: 1 }] },
  { id: "d", title: "Want buy more colors", kind: "direct", you: "Look new hat bright blue", them: "That blue hat looks great on you!", intended: "Want buy more colors",
    stages: [{ typed: t("w b m c"), guesses: ["Want buy more colors", "What beautiful matching colors", "Want blue match coat", "We both made choices", "Want be my cute"], rank: 1 }] },
  { id: "e", title: "That sounds kind of lonely.", kind: "direct", you: "Exactly! But it's worth it, because they're worth it. So, what have you been up to lately?", them: "Not much. Just hanging out by myself, mostly.", intended: "That sounds kind of lonely.",
    stages: [{ typed: t("t s k o l"), guesses: ["That sounds kind of lonely.", "That seems kind of lonely.", "The same kind of life.", "This sounds kind of lonely", "The situation keeps on lingering."], rank: 1 }] },
  { id: "f", title: "Thomas never wins", kind: "keyword", you: "Olivia beats Thomas easily", them: "Wow, really? Shocking!", intended: "Thomas never wins",
    stages: [
      { typed: t("t n w"), guesses: ["Thomas needs work", "That's not what", "Team needs work", "The news was", "The new winner"], rank: null },
      { label: "Not in the list? Add the longest word", typed: t("thomas n w"), guesses: ["Thomas needs work", "Thomas never wins", "Thomas not winning", "Thomas needs winning", "Thomas not weak"], rank: 2 },
    ] },
  { id: "g", title: "It was so good!", kind: "keyword", you: "Chocolate, my favorite!", them: "Great choice! You remember last time?", intended: "It was so good!",
    stages: [
      { typed: t("i w s g"), guesses: ["I want something good!", "I want sprinkles good!", "I was so good.", "I want some green.", "I was so greedy!"], rank: null },
      { label: "Not in the list? Add the longest word", typed: t("i w s good"), guesses: ["I was so good.", "I want something good.", "I will say good.", "It was so good", "I would say good."], rank: 4 },
    ] },
  { id: "h", title: "Stop joking around (miss)", kind: "miss", you: "Need serious help", them: "Right, water will save the day", intended: "Stop joking around",
    stages: [
      { typed: t("s j a"), guesses: ["Sure, just another", "So, just add?", "So just a", "so just anything", "So just awesome"], rank: null },
      { label: "Not in the list? Add the longest word", typed: t("s j around"), guesses: ["so just around", "Sure, just around", "stay just around", "Soup, juice around", "sorry just around"], rank: null },
    ] },
];

export const letterCount = (s: string) => s.replace(/[^\p{L}\p{N}]/gu, "").length;

export interface Pair { label: string; base: number; trained: number; unit?: string }

export const RESULTS: Pair[] = [
  { label: "Found overall", base: 12.4, trained: 69.3 },
  { label: "Found, AAC-user turns", base: 24.7, trained: 74.7 },
  { label: "Found, SODA 3-12 words", base: 14.2, trained: 78.8 },
  { label: "Found, SODA 13-25 words", base: 0.2, trained: 53.4 },
  { label: "Top-1 from initials", base: 3.2, trained: 37.2 },
  { label: "Top-5 from initials", base: 5.7, trained: 50.9 },
  { label: "Top-5 with keyword", base: 11.4, trained: 66.1 },
  { label: "Guesses that fit the initials", base: 42.2, trained: 100 },
  { label: "Keystroke savings", base: -24.8, trained: 38.4 },
];

export const RESULT_NOTES = [
  "Eval items sharing no 8-word run with any training text: 13.7% -> 68.7%.",
  "General reasoning kept: GSM8K 92.0% -> 94.3%.",
  "Greedy, one reply: found 7.8% -> 54.2%.",
];

export const REPLIES_CURVE = [
  { k: 0, found: 54.0 }, { k: 2, found: 58.6 }, { k: 4, found: 62.2 }, { k: 8, found: 65.8 }, { k: 16, found: 69.3 },
];

export const FRONTIER_BARS = [
  { label: "AAC Expander", value: 68.0, ours: true },
  { label: "Kimi K3.1 Pro (thinking)", value: 58.4, ours: false },
  { label: "GLM-5.4", value: 36.4, ours: false },
  { label: "DeepSeek V4.1 Flash", value: 32.6, ours: false },
];

export const FRONTIER_TABLE = [
  { model: "Kimi K3.1 Pro", items: "291", theirs: "58.4", ours: "68.0", diff: "+9.6", ci: "+3.4 to +15.8" },
  { model: "GLM-5.4", items: "291", theirs: "36.4", ours: "68.0", diff: "+31.6", ci: "+25.8 to +37.8" },
  { model: "DeepSeek V4.1 Flash", items: "1,000", theirs: "32.6", ours: "68.0", diff: "+35.4", ci: "+32.2 to +38.7" },
];

export const DEVICE_TABLE = [
  { replies: "1", gpu: "5.2 s", cpu: "8-10 s" },
  { replies: "3", gpu: "9.3 s", cpu: "16.2 s" },
  { replies: "5", gpu: "11.5 s", cpu: "18.5 s" },
  { replies: "17", gpu: "24 s", cpu: "39 s" },
];

export const USER_TEST = [
  { label: "Time per message", usual: "18 s", expander: "13 s" },
  { label: "Input actions", usual: "Baseline", expander: "About 40% fewer" },
  { label: "Corrections per message", usual: "0.2", expander: "0.3" },
  { label: "Confidence getting the message across (1-5)", usual: "3.3", expander: "4.2" },
];

export const SAFETY_BARS = [
  { label: "Base model", value: 0.3, detail: "6 of 2,000", tone: "base" as const },
  { label: "Kimi K3.1 Pro", value: 0.7, detail: "4 of 600", tone: "muted" as const },
  { label: "AAC Expander", value: 2.3, detail: "46 of 2,000", tone: "trained" as const },
];

export const PLATFORMS = [
  { name: "NVIDIA", line: "Base model Nemotron 3.5 Bolt E4B (nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16)." },
  { name: "Halo by White Circle", line: "The post-training toolkit (offline GRPO and SFT recipes, Docker images)." },
  { name: "White Circle API", line: "Four custom safety policies that audited the suggestion lists, and the live demo's optional filter." },
  { name: "Modal", line: "All training and evaluation on H100s, about $115, and the live demo endpoint on an L4." },
  { name: "Nebius Token Factory", line: "Teacher data (DeepSeek V4.1 Flash) and frontier baselines (Kimi K3.1 Pro, GLM-5.4), $62.84." },
  { name: "Hugging Face", line: "Model, GGUF, datasets and writeup." },
  { name: "llama.cpp", line: "4-bit GGUF and on-laptop inference." },
  { name: "Lovable", line: "This site, synced with github.com/PeytonLi/aac-expander." },
  { name: "Claude Code (Anthropic)", line: "Coding agent used to build the pipeline." },
];
